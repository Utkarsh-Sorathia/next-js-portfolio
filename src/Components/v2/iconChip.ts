// Tool logos sit on a small round chip. Most are coloured or dark and read on
// white; these few are white artwork and need a dark chip instead.
const LIGHT_ICONS = new Set(['/skills/nextjs.webp', '/skills/github-white.webp', '/skills/aws.webp'])

export const iconChipClass = (icon: string) => (LIGHT_ICONS.has(icon) ? 'bg-ink' : 'bg-white')
