// Clearly marked placeholder for an image that will be added later. Swap the whole element for an <img>.
export default function Ph({ label = 'Image', className = '' }) {
  return <div className={'ph ' + className} role="img" aria-label={'Placeholder: ' + label}><span>{label}</span></div>
}
