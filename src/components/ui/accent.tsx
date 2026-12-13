import type { ReactNode } from 'react'

/** Editorial serif accent for section headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="type-accent">{children}</em>
}

/** Preserve a dynamic heading's copy while accenting its last word. */
export function AccentText({ text }: { text: string }) {
  const match = text.match(/^(.*\s)(\S+)$/s)
  return match ? <>{match[1]}<Accent>{match[2]}</Accent></> : <Accent>{text}</Accent>
}
