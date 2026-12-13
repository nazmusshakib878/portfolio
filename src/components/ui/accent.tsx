import type { ReactNode } from 'react'

/** Editorial serif accent for section headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="type-accent">{children}</em>
}
