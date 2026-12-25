// The page is neutral: "ink" (black) or "fog" (light grey). Colour belongs to the product: the app screens, the icons, the teeth, the body and the sky over the clinic day.
// "night" is ink with the app's dark theme. The colours are in styles/tones.css.
const DEEP = ['ink', 'night']

// "tint" gives the variables only, for the header and for panels that paint themselves.
export const tint = (t) => `t-${t}` + (DEEP.includes(t) ? ' deep' : '') + (t === 'night' ? ' eve' : '')
export const tone = (t) => 'tone ' + tint(t)

export const HUE = { dental: 'blue', physiotherapy: 'coral', homeopathy: 'green', 'ai-receptionist': 'blue', appointments: 'coral', reminders: 'violet', whatsapp: 'green', scribe: 'cyan', voice: 'violet', scan: 'amber', billing: 'blue', insights: 'cyan', inventory: 'green', team: 'coral' }
export const opening = (path) => (path === '/credits' ? 'fog' : 'ink')
export const GLYPH = { dental: 'tooth', physiotherapy: 'body', homeopathy: 'leaf', 'ai-receptionist': 'phone', appointments: 'calendar', reminders: 'bell', whatsapp: 'chat', scribe: 'mic', voice: 'spark', scan: 'scan', billing: 'rupee', insights: 'tasks', inventory: 'box', team: 'people' }
