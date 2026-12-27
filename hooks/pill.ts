import type { Kind } from './lessons'

// The desktop app has no rounded fill for a Box, so the label is drawn whole.
// Muted on purpose: the app around it is grey. [on dark, on light]
const TINTS: Record<Kind, [string, string]> = {
  'phrasal verb': ['#9db899', '#4f6e4b'],
  'irregular verb': ['#a3aacd', '#565f8f'],
  tense: ['#93b3c2', '#44697b'],
  expression: ['#cbb48c', '#7d6234'],
  construction: ['#bb9fc2', '#6f5278'],
}

export const tint = (kind: Kind) => TINTS[kind][0]

export function pill(kind: Kind): string {
  const [dark, light] = TINTS[kind]
  const width = Math.round(kind.length * 6.3 + 20)
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="22" viewBox="0 0 ${width} 22">` +
    `<style>rect,text{fill:${dark}}@media(prefers-color-scheme:light){rect,text{fill:${light}}}</style>` +
    `<rect width="${width}" height="22" rx="11" fill-opacity=".15"/>` +
    `<text x="50%" y="15.2" text-anchor="middle" font-family="-apple-system,system-ui,'Segoe UI',sans-serif" font-size="12" font-weight="500">${kind}</text></svg>`
  )
}
