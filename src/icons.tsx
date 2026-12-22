import type { JSX } from "react"

const ICON_SIZE = 22

export function AddIcon(): JSX.Element {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
    </svg>
  )
}

export function SwapIcon(): JSX.Element {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 17.01V10h-2v7.01h-3L15 21l4-3.99h-3zM9 3 5 6.99h3V14h2V6.99h3L9 3z" />
    </svg>
  )
}

export function LogoMark(): JSX.Element {
  return (
    <svg width="34" height="22" viewBox="0 0 34 22" overflow="visible" aria-hidden="true">
      <defs>
        <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#00d68f" floodOpacity="0.65" />
        </filter>
        <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#ff5468" floodOpacity="0.65" />
        </filter>
      </defs>
      <circle cx="11" cy="11" r="9" fill="#00d68f" filter="url(#glow-green)" />
      <circle cx="23" cy="11" r="9" fill="#ff5468" fillOpacity="0.9" filter="url(#glow-red)" />
    </svg>
  )
}
