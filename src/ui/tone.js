// Every section stands on one flat colour. The colours themselves are in styles/tones.css.
const DEEP = ['blue', 'teal', 'green', 'navy', 'dusk', 'night']
const EVENING = ['dusk', 'night'] // the app screens switch to their dark theme here

// "tint" gives the colour's variables only, for the header and for panels that paint themselves.
export const tint = (t) => `t-${t}` + (DEEP.includes(t) ? ' deep' : '') + (EVENING.includes(t) ? ' eve' : '')
export const tone = (t) => 'tone ' + tint(t)

export const FEATURE_TONE = { 'ai-receptionist': 'blue', appointments: 'apricot', reminders: 'dusk', whatsapp: 'green', scribe: 'teal', voice: 'night', scan: 'gold', billing: 'blue', insights: 'sky', inventory: 'green', team: 'teal' }
const OPENING = { '/': 'blue', '/features': 'blue', '/for/dental': 'teal', '/for/physiotherapy': 'blue', '/for/homeopathy': 'green', '/security': 'navy', '/start': 'blue', '/credits': 'sky' }
export const opening = (path) => OPENING[path] || FEATURE_TONE[path.replace('/features/', '')] || 'blue'
