import type { HTMLAttributes } from 'react'

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`rounded-2xl border border-white/10 bg-white/[.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-200/40 hover:shadow-[0_12px_36px_rgba(43,217,181,.12)] motion-reduce:transform-none motion-reduce:transition-none ${className}`} />
}
