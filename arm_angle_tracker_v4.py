"""
Arm movement tracker + bend angle report (video upload version)
OpenCV + MediaPipe Tasks API (works with Python 3.13 and latest mediapipe)

Install:
    pip install opencv-python mediapipe numpy matplotlib

Run:
    python arm_angle_tracker_v4.py
Choose a video, choose the arm, and watch the analysis.
Keys while playing: q / ESC = quit early (report is still created), space = pause

What is measured (all in degrees):
  1. Upper arm (shoulder -> elbow): angle away from the body/torso line.
        0   = arm hanging straight down along the body
        90  = arm held out sideways / forward, level with shoulder
        180 = arm straight up
  2. Forearm (elbow -> wrist): bend at the elbow relative to the upper arm.
        0   = arm fully straight
        90  = right angle
        150 = forearm folded up close to the upper arm
  3. Elbow inner angle (shoulder-elbow-wrist) = 180 - forearm bend.

Outputs (saved next to your video):
    <video>_annotated.mp4, <video>_angles.csv, <video>_report.txt, <video>_report.png
"""

import csv
import math
import os
import urllib.request
import tkinter as tk
from tkinter import filedialog, messagebox

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision

MODEL_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "pose_landmarker_full.task")
MODEL_URL = (
    "https://storage.googleapis.com/mediapipe-models/pose_landmarker/"
    "pose_landmarker_full/float16/latest/pose_landmarker_full.task"
)

IDX = {
    "left":  {"shoulder": 11, "elbow": 13, "wrist": 15, "hip": 23},
    "right": {"shoulder": 12, "elbow": 14, "wrist": 16, "hip": 24},
}

# Simple repetition counter thresholds (forearm bend, degrees)
REP_BENT_ABOVE = 90    # counts as "bent" when forearm bend goes above this
REP_STRAIGHT_BELOW = 40  # and "straightened" when it drops below this
SMOOTH = 0.3  # lower = smoother


def ensure_model():
    if not os.path.exists(MODEL_FILE):
        print("Downloading pose model (one time)...")
        urllib.request.urlretrieve(MODEL_URL, MODEL_FILE)
        print("Model downloaded.")


def calculate_angle(a, b, c):
    """Angle in degrees at point b formed by a-b-c."""
    a, b, c = np.array(a), np.array(b), np.array(c)
    ba, bc = a - b, c - b
    cos_a = np.dot(ba, bc) / (np.linalg.norm(ba) * np.linalg.norm(bc) + 1e-9)
    return math.degrees(math.acos(np.clip(cos_a, -1.0, 1.0)))


def ema(prev, new):
    return new if prev is None else SMOOTH * new + (1 - SMOOTH) * prev


def choose_video_and_arm():
    root = tk.Tk()
    root.withdraw()
    root.attributes("-topmost", True)
    path = filedialog.askopenfilename(
        title="Select a video to analyse",
        filetypes=[("Video files", "*.mp4 *.avi *.mov *.mkv *.wmv *.m4v"), ("All files", "*.*")],
    )
    if not path:
        root.destroy()
        return None, None
    right = messagebox.askyesno("Which arm?", "Track the RIGHT arm?\n\nYes = Right arm\nNo = Left arm")
    root.destroy()
    return path, ("right" if right else "left")


def stats(values):
    v = np.array(values)
    return {"min": v.min(), "max": v.max(), "mean": v.mean(), "range": v.max() - v.min()}


def build_report(video_path, arm, fps, total_frames, data, reps):
    t = np.array(data["time"])
    lines = []
    lines.append("=" * 60)
    lines.append("ARM MOVEMENT REPORT")
    lines.append("=" * 60)
    lines.append(f"Video         : {os.path.basename(video_path)}")
    lines.append(f"Arm tracked   : {arm.title()}")
    lines.append(f"Frames        : {total_frames} analysed, {len(t)} with arm detected "
                 f"({100 * len(t) / max(total_frames, 1):.0f}%)")
    lines.append(f"Duration      : {total_frames / fps:.1f} s")
    lines.append("")

    sections = [
        ("UPPER ARM  (shoulder -> elbow), angle from body line", "upper",
         "0 = hanging down, 90 = level with shoulder, 180 = straight up"),
        ("FOREARM BEND  (elbow -> wrist), bend relative to upper arm", "bend",
         "0 = fully straight, 90 = right angle, higher = more bent"),
        ("ELBOW INNER ANGLE  (shoulder-elbow-wrist)", "inner",
         "180 = fully straight, smaller = more bent"),
    ]
    for title, key, note in sections:
        s = stats(data[key])
        lines.append(title)
        lines.append(f"  ({note})")
        lines.append(f"  Minimum         : {s['min']:.1f} deg")
        lines.append(f"  Maximum         : {s['max']:.1f} deg")
        lines.append(f"  Average         : {s['mean']:.1f} deg")
        lines.append(f"  Range of motion : {s['range']:.1f} deg")
        lines.append("")

    bend = np.array(data["bend"])
    upper = np.array(data["upper"])
    lines.append("KEY MOMENTS")
    lines.append(f"  Most bent forearm   : {bend.max():.1f} deg at {t[bend.argmax()]:.2f} s")
    lines.append(f"  Straightest forearm : {bend.min():.1f} deg at {t[bend.argmin()]:.2f} s")
    lines.append(f"  Highest upper arm   : {upper.max():.1f} deg at {t[upper.argmax()]:.2f} s")
    lines.append(f"  Lowest upper arm    : {upper.min():.1f} deg at {t[upper.argmin()]:.2f} s")
    lines.append("")
    lines.append(f"ESTIMATED REPETITIONS (elbow bend > {REP_BENT_ABOVE} then < {REP_STRAIGHT_BELOW}): {reps}")
    lines.append("")
    lines.append("Note: angles come from a 2D video image, so they are most accurate when the")
    lines.append("arm moves across the camera view (side-on) and least accurate when it moves")
    lines.append("toward or away from the camera.")
    return "\n".join(lines)


def save_graph(path, data, arm):
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
    except ImportError:
        print("matplotlib not installed - skipping graph (pip install matplotlib).")
        return False

    fig, axes = plt.subplots(2, 1, figsize=(10, 7), sharex=True)
    axes[0].plot(data["time"], data["upper"], color="tab:blue")
    axes[0].set_ylabel("Upper arm angle (deg)")
    axes[0].set_title(f"{arm.title()} arm - upper arm (shoulder to elbow)")
    axes[0].grid(alpha=0.3)

    axes[1].plot(data["time"], data["bend"], color="tab:green")
    axes[1].set_ylabel("Forearm bend (deg)")
    axes[1].set_xlabel("Time (s)")
    axes[1].set_title("Forearm bend (elbow to wrist)")
    axes[1].grid(alpha=0.3)

    fig.tight_layout()
    fig.savefig(path, dpi=130)
    plt.close(fig)
    return True


def main():
    video_path, arm = choose_video_and_arm()
    if not video_path:
        print("No video selected. Exiting.")
        return

    ensure_model()

    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise SystemExit(f"Could not open video: {video_path}")

    fps = cap.get(cv2.CAP_PROP_FPS)
    if not fps or fps < 1:
        fps = 30
    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    base = os.path.splitext(video_path)[0]
    out_video, out_csv = base + "_annotated.mp4", base + "_angles.csv"
    out_txt, out_png = base + "_report.txt", base + "_report.png"

    writer = cv2.VideoWriter(out_video, cv2.VideoWriter_fourcc(*"mp4v"), fps, (w, h))

    options = vision.PoseLandmarkerOptions(
        base_options=mp_python.BaseOptions(model_asset_path=MODEL_FILE),
        running_mode=vision.RunningMode.VIDEO,
        num_poses=1,
    )
    landmarker = vision.PoseLandmarker.create_from_options(options)

    ids = IDX[arm]
    s_upper = s_bend = None
    frame_idx = 0
    paused = False
    frame = None
    data = {"time": [], "upper": [], "bend": [], "inner": []}
    reps, state = 0, "straight"

    log_file = open(out_csv, "w", newline="")
    log = csv.writer(log_file)
    log.writerow(["frame", "time_sec", "upper_arm_angle", "forearm_bend", "elbow_inner_angle"])

    scale = min(1.0, 900 / max(w, h))
    cv2.namedWindow("Arm Angle Tracker", cv2.WINDOW_NORMAL)
    cv2.resizeWindow("Arm Angle Tracker", int(w * scale), int(h * scale))

    while True:
        if not paused:
            ok, frame = cap.read()
            if not ok:
                break

            rgb = np.ascontiguousarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
            mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
            result = landmarker.detect_for_video(mp_image, int(frame_idx * 1000 / fps))

            if result.pose_landmarks:
                lm = result.pose_landmarks[0]

                def pt(name):
                    p = lm[ids[name]]
                    return (p.x * w, p.y * h)

                shoulder, elbow, wrist, hip = (pt(n) for n in ("shoulder", "elbow", "wrist", "hip"))

                upper_raw = calculate_angle(hip, shoulder, elbow)        # upper arm vs body line
                inner_raw = calculate_angle(shoulder, elbow, wrist)      # elbow inner angle
                bend_raw = 180.0 - inner_raw                             # forearm bend vs upper arm

                s_upper = ema(s_upper, upper_raw)
                s_bend = ema(s_bend, bend_raw)
                inner = 180.0 - s_bend
                time_s = frame_idx / fps

                data["time"].append(time_s)
                data["upper"].append(s_upper)
                data["bend"].append(s_bend)
                data["inner"].append(inner)
                log.writerow([frame_idx, round(time_s, 3), round(s_upper, 2),
                              round(s_bend, 2), round(inner, 2)])

                # simple repetition counter
                if state == "straight" and s_bend > REP_BENT_ABOVE:
                    state = "bent"
                elif state == "bent" and s_bend < REP_STRAIGHT_BELOW:
                    state = "straight"
                    reps += 1

                # drawing
                p_h, p_s, p_e, p_w = (tuple(map(int, p)) for p in (hip, shoulder, elbow, wrist))
                cv2.line(frame, p_h, p_s, (180, 180, 180), 2)
                cv2.line(frame, p_s, p_e, (255, 150, 0), 5)   # upper arm
                cv2.line(frame, p_e, p_w, (0, 255, 0), 5)     # forearm
                for p in (p_s, p_e, p_w):
                    cv2.circle(frame, p, 8, (0, 0, 255), -1)

                cv2.putText(frame, f"{s_upper:.0f}", (p_s[0] + 10, p_s[1] + 30),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 150, 0), 2)
                cv2.putText(frame, f"{s_bend:.0f}", (p_e[0] + 10, p_e[1] - 10),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
                cv2.putText(frame, f"Upper arm (shoulder-elbow): {s_upper:.1f} deg", (20, 35),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 150, 0), 2)
                cv2.putText(frame, f"Forearm bend (elbow-wrist): {s_bend:.1f} deg", (20, 65),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
                cv2.putText(frame, f"Reps: {reps}", (20, 95),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 0), 2)
            else:
                cv2.putText(frame, "No person detected", (20, 35),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255), 2)

            writer.write(frame)
            frame_idx += 1

        if frame is not None:
            cv2.imshow("Arm Angle Tracker", frame)
        key = cv2.waitKey(1) & 0xFF
        if key in (ord("q"), 27):
            break
        if key == ord(" "):
            paused = not paused

    landmarker.close()
    cap.release()
    writer.release()
    log_file.close()
    cv2.destroyAllWindows()

    if not data["time"]:
        print("The arm was not detected in this video, so no report could be made.")
        print("Try a video where the whole upper body is clearly visible.")
        return

    report = build_report(video_path, arm, fps, frame_idx, data, reps)
    print("\n" + report)
    with open(out_txt, "w", encoding="utf-8") as f:
        f.write(report)
    graph_ok = save_graph(out_png, data, arm)

    print("\nFiles saved next to your video:")
    print(f"  Annotated video : {out_video}")
    print(f"  Angles CSV      : {out_csv}")
    print(f"  Text report     : {out_txt}")
    if graph_ok:
        print(f"  Graph           : {out_png}")

    # Show the report in a popup too
    root = tk.Tk()
    root.withdraw()
    root.attributes("-topmost", True)
    messagebox.showinfo("Arm movement report", report)
    root.destroy()


if __name__ == "__main__":
    main()
