import { useMemo, useState } from 'react'

// A working miniature of the repertorization grid. Grades here are sample values for the demonstration.
const REM = ['Nux-v', 'Puls', 'Lyc', 'Ars', 'Sulph', 'Nat-m', 'Phos']
const RUB = [
  ['Mind', 'Irritability', [3, 1, 3, 2, 2, 2, 2]],
  ['Generals', 'Cold, aggravates', [3, 0, 2, 3, 0, 0, 2]],
  ['Generals', 'Warm room, aggravates', [0, 3, 2, 0, 3, 2, 0]],
  ['Mind', 'Consolation, aggravates', [1, 0, 1, 1, 0, 3, 0]],
  ['Particulars', 'Acidity after eating', [3, 2, 3, 2, 2, 1, 2]],
  ['Generals', 'Wakes at 3 am', [3, 0, 0, 2, 1, 0, 0]],
]
const W = ['Off', 'Normal', 'Important', 'Characteristic']

export default function Repertory({ compact }) {
  const [w, setW] = useState(compact ? [3, 2, 0, 0, 2, 1] : [3, 2, 0, 0, 1, 2])
  const rank = useMemo(() => REM.map((name, i) => ({
    name, i,
    covered: RUB.reduce((s, r, n) => s + (w[n] && r[2][i] ? 1 : 0), 0),
    score: RUB.reduce((s, r, n) => s + w[n] * r[2][i], 0),
  })).sort((a, b) => b.covered - a.covered || b.score - a.score), [w])
  const used = w.filter(Boolean).length
  const cols = rank.slice(0, compact ? 4 : 5)
  return (
    <div className={'u-card rep' + (compact ? ' compact' : '')}>
      <div className="u-row between rep-top"><p className="u-h">Repertorize</p><span className="u-sub">{used} rubrics</span></div>
      <div className="rep-scroll">
        <table>
          <caption className="vh">Rubrics against the leading remedies. Change a rubric’s weight and the order updates.</caption>
          <thead><tr><th scope="col">Rubric</th>{cols.map((c, n) => <th key={c.name} scope="col" className={!n && used ? 'top' : ''}>{c.name}</th>)}</tr></thead>
          <tbody>
            {RUB.map(([ch, name, g], n) => (
              <tr key={name} className={w[n] ? '' : 'off'}>
                <th scope="row">
                  <button type="button" onClick={() => setW((x) => x.map((v, k) => (k === n ? (v + 1) % 4 : v)))}>
                    <span className={'rep-w w' + w[n]} aria-hidden="true"><i /><i /><i /></span>
                    <span><small>{ch}</small> {name}<span className="vh">. Weight: {W[w[n]]}. Change it</span></span>
                  </button>
                </th>
                {cols.map((c, k) => <td key={c.name} className={!k && used ? 'top' : ''}>{g[c.i] ? <span className={'g g' + g[c.i]}>{g[c.i]}</span> : <span className="g g0">·</span>}</td>)}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th scope="row">Covered, of {used}</th>{cols.map((c, k) => <td key={c.name} className={!k && used ? 'top' : ''}>{c.covered}</td>)}</tr>
            <tr><th scope="row">Score</th>{cols.map((c, k) => <td key={c.name} className={!k && used ? 'top' : ''}><b>{c.score}</b></td>)}</tr>
          </tfoot>
        </table>
      </div>
      <p className="rep-n">Tap a rubric to change its weight. Sample grades.</p>
    </div>
  )
}
