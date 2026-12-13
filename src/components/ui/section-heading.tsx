import { AccentText } from './accent'

export function SectionHeading({index,label,title,description}:{index:string,label:string,title:string,description?:string}){return <div className="grid gap-5 lg:grid-cols-[.35fr_1fr]"><p className="eyebrow">{index} / {label}</p><div><h2 className="section-title display font-semibold"><AccentText text={title} /></h2>{description&&<p className="muted mt-6 max-w-2xl text-base leading-8">{description}</p>}</div></div>}
