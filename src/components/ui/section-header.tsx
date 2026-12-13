import type { ReactNode } from 'react'

export function SectionHeader({ label, title, subtitle, id }: { label: string; title: ReactNode; subtitle: string; id: string }) {
  return <div className="space-y-3 border-b border-white/10 pb-7"><p className="text-xs font-bold uppercase tracking-widest text-teal-200">{label}</p><h2 id={id} className="display text-[clamp(2.5rem,4.8vw,4.8rem)] font-semibold leading-tight text-white">{title}</h2><p className="max-w-3xl text-base leading-7 text-slate-300">{subtitle}</p></div>
}
