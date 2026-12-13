import type { ReactNode } from 'react'

export function SectionHeader({ label, title, subtitle, id }: { label: string; title: ReactNode; subtitle: string; id: string }) {
  return <div className="space-y-3 border-b border-white/10 pb-7"><p className="text-xs font-bold uppercase tracking-widest text-teal-200">{label}</p><h2 id={id} className="section-title display font-semibold text-white">{title}</h2><p className="max-w-3xl text-base leading-7 text-slate-300">{subtitle}</p></div>
}
