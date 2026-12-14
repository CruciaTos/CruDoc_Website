import { SPECIALITIES } from '../data.js'

export default function Picker({ label, sp, onPick }) {
  return (
    <div className="picker">
      <span>{label}</span>
      {Object.entries(SPECIALITIES).map(([k, d]) => (
        <button key={k} className={sp === k ? 'act' : ''} onClick={() => onPick(k)}>{d.label}</button>
      ))}
    </div>
  )
}
