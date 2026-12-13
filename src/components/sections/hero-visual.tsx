'use client'

import Image from 'next/image'

export function HeroVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0c0f16] ring-1 ring-teal-200/20 shadow-[0_0_32px_rgba(43,217,181,.12)] [transform:translateZ(0)]">
      <Image
        src="/images/portrait-optimized.webp"
        alt="Md. Nazmus Shakib"
        fill
        preload
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 440px, 460px"
        className="pointer-events-none select-none object-cover object-[center_10%] [mask-image:linear-gradient(to_bottom,#000_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_84%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] bottom-[3%] top-[12%] border-x border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[3%] bottom-[8%] h-px bg-gradient-to-r from-transparent via-[#2bd9b5]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(43,217,181,.05),transparent_28%,transparent_70%,rgba(124,92,255,.07))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/60 via-transparent to-transparent"
      />
    </div>
  )
}
