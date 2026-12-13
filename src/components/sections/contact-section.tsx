'use client'

import { Accent } from '@/components/ui/accent'
import { SectionHeader } from '@/components/ui/section-header'
import { useState, type ReactNode } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  Mail,
  MapPin,
  Send,
  XCircle,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import { Reveal } from '@/components/ui/reveal'
import { CopyEmailButton } from '@/components/ui/copy-email-button'
import { portfolioData } from '@/data/portfolio'
import { socialLinks } from '@/constants/social-links'
import { contactSchema, projectTypeOptions, type ContactValues } from '@/lib/contact'

function emailDraft(values: ContactValues) {
  const subject = `Inquiry: ${values.projectType}`
  const body = `Name: ${values.name}\nEmail: ${values.email}\nInquiry topic: ${values.projectType}\n\n${values.message}`
  return `mailto:${portfolioData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function ContactSection() {
  return (
    <section id="contact" className="section section-cv relative overflow-hidden" aria-labelledby="contact-heading">
      <span id="availability" className="scroll-mt-24" />
      <div className="shell relative">
        {/* Section Header */}
        <Reveal>
          <SectionHeader id="contact-heading" label="Contact &amp; Inquiries" title={<>Let&apos;s build <span className="sm:whitespace-nowrap">something <Accent>meaningful.</Accent></span></>} subtitle="Let's discuss your engineering needs, open roles, or project requirements." />
          <div>
              <div className="mt-5 flex flex-wrap gap-2" aria-label="Availability">{['Full-time', 'Remote', 'Freelance'].map((item) => <span key={item} className="rounded-full border border-teal-200/25 bg-teal-200/5 px-3 py-2 text-sm text-teal-100">{item}</span>)}</div>
              <div className="mt-4 flex flex-wrap gap-3"><a className="button secondary min-h-11" href={portfolioData.resumeDownloadHref} download="Nazmus_Shakib_CV.pdf">Resume</a><a className="button secondary min-h-11" href={portfolioData.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div>
          </div>
        </Reveal>

        <div className="contact-composition mt-14 grid items-stretch gap-6 lg:mt-16 lg:grid-cols-[.78fr_1.22fr]">
          {/* Left Column: Direct Contact Methods */}
          <Reveal className="h-full">
            <aside className="contact-channels flex h-full flex-col justify-between rounded-[26px] border border-white/10 bg-[rgba(15,18,25,0.78)] p-6 sm:p-8 backdrop-blur-xl">
              <div>
                <p className="eyebrow text-[#69e6cd]">Direct Channels</p>
                <h3 className="display mt-2 text-xl sm:text-2xl font-bold text-[#f2f3f7]">
                  Let&apos;s connect
                </h3>
                <p className="muted mt-2 text-[15px] sm:text-[15px] leading-relaxed">
                  Whether you have an open engineering role, an upcoming project, or a technical inquiry, reach out through any of these verified channels.
                </p>

                <div className="mt-7 space-y-3">
                  {/* 1. Email Channel + Copy Button */}
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-white/20">
                    <div className="contact-email-row flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-[rgba(43,217,181,0.08)] text-[#69e6cd]">
                          <Mail size={18} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#aeb6c3]">
                            Email Address
                          </p>
                          <a
                            href={`mailto:${portfolioData.email}`}
                            className="text-xs sm:text-sm font-semibold text-[#f2f3f7] hover:text-[#69e6cd] transition"
                          >
                            {portfolioData.email}
                          </a>
                        </div>
                      </div>
                      <CopyEmailButton variant="badge" />
                    </div>
                  </div>

                  {/* 2. WhatsApp Direct Link */}
                  <a
                    href={socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-emerald-500/30 hover:bg-emerald-500/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition group-hover:scale-105">
                        <FaWhatsapp size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#aeb6c3]">
                          WhatsApp
                        </p>
                        <p className="text-[15px] sm:text-[15px] font-semibold text-[#f2f3f7] group-hover:text-emerald-400 transition">
                          Direct Instant Message
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#aeb6c3] group-hover:text-emerald-400 transition" />
                  </a>

                  {/* 3. LinkedIn Profile Link */}
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-[rgba(168,130,255,0.3)] hover:bg-[rgba(168,130,255,0.04)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-[rgba(168,130,255,0.1)] text-[#c4b5fd] transition group-hover:scale-105">
                        <FaLinkedinIn size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#aeb6c3]">
                          LinkedIn
                        </p>
                        <p className="text-[15px] sm:text-[15px] font-semibold text-[#f2f3f7] group-hover:text-[#c4b5fd] transition">
                          Professional Profile
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#aeb6c3] group-hover:text-[#c4b5fd] transition" />
                  </a>

                  {/* 4. GitHub Profile Link */}
                  <a
                    href={portfolioData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-white/20 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-white/[0.06] text-white transition group-hover:scale-105">
                        <FaGithub size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#aeb6c3]">
                          GitHub
                        </p>
                        <p className="text-[15px] sm:text-[15px] font-semibold text-[#f2f3f7] group-hover:text-white transition">
                          @nazmusshakib878
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#aeb6c3] group-hover:text-white transition" />
                  </a>
                  <a
                    href={portfolioData.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-white/20 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-white/[0.06] text-white">
                        <FaXTwitter size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#aeb6c3]">X (Twitter)</p>
                        <p className="text-[15px] font-semibold text-[#f2f3f7] sm:text-[15px]">@NazmusS67009462</p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#aeb6c3]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Location & Timezone Indicator */}
              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <div className="flex items-center gap-3 text-[#aeb6c3]">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-white/[0.04] text-[#69e6cd]">
                    <MapPin size={15} />
                  </span>
                  <div className="text-xs">
                    <p className="font-semibold text-[#f2f3f7]">{portfolioData.location}</p>
                    <p className="text-[#aeb6c3] text-[15px]">UTC+6 &middot; Remote &amp; Global Availability</p>
                  </div>
                </div>
              </div>
            </aside>
          </Reveal>

          {/* Right Column: Upgraded Validated Form */}
          <Reveal className="h-full">
            <div className="contact-form-panel h-full rounded-[26px] border border-[rgba(124,92,255,0.2)] bg-[rgba(17,15,27,0.78)] p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
              <div className="mb-7">
                <p className="eyebrow text-[#c4b8ff]">Send a Message</p>
                <h3 className="display mt-1 text-xl sm:text-2xl font-bold text-[#f2f3f7]">
                  Get in touch
                </h3>
                <p className="muted mt-1.5 text-[15px] sm:text-[15px]">
                  Fill in your details below and I will get back to you promptly.
                </p>
              </div>

              <ContactFormDetailed />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactFormDetailed() {
  const [isSending, setIsSending] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      projectType: 'Full-Time / Engineering Role',
      message: '',
      company: '',
    },
  })

  const [status, setStatus] = useState<{ kind: 'idle' | 'ok' | 'error'; message: string; draftHref?: string }>({
    kind: 'idle',
    message: '',
  })

  async function submit(values: ContactValues) {
    if (isSending) return
    const draftHref = emailDraft(values)
    setIsSending(true)
    setStatus({ kind: 'idle', message: '' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          projectType: values.projectType,
          message: values.message,
          company: values.company,
        }),
      })

      if (!response.ok) {
        const message = response.status === 429
          ? 'Too many requests. Please wait up to 15 minutes before trying again, or use your email app.'
          : response.status === 503
            ? 'Message delivery is temporarily unavailable. Please use your email app instead.'
            : response.status === 400
              ? 'Please check your form details and try again, or use your email app.'
              : 'Message delivery failed. Open your email app to review and send your message instead.'
        setStatus({ kind: 'error', message, draftHref })
        return
      }

      setStatus({
        kind: 'ok',
        message: 'Your message was sent successfully! I will review your requirements and respond promptly.',
      })
      reset()
    } catch {
      setStatus({
        kind: 'error',
        message: 'Message delivery failed. Open your email app to review and send your message instead.',
        draftHref,
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} onChange={() => { if (status.kind !== 'idle') setStatus({ kind: 'idle', message: '' }) }} className="space-y-4" noValidate>
      {/* Honeypot hidden field */}
      <input {...register('company')} className="hidden" tabIndex={-1} autoComplete="off" />

      {/* 1. Name & Email Row */}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="contact-name" label="Your Name" error={errors.name?.message}>
          <input
            {...register('name')}
            id="contact-name"
            autoComplete="name"
            placeholder="Your name or organization"
            aria-describedby={errors.name?.message ? 'contact-name-error' : undefined}
            aria-invalid={!!errors.name?.message}
            className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#2bd9b5]/70 focus:bg-white/[0.05] focus:ring-1 focus:ring-[#2bd9b5]/30 focus:outline-none transition"
          />
        </FormField>

        <FormField id="contact-email" label="Your Email" error={errors.email?.message}>
          <input
            {...register('email')}
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="your.email@example.com"
            aria-describedby={errors.email?.message ? 'contact-email-error' : undefined}
            aria-invalid={!!errors.email?.message}
            className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#2bd9b5]/70 focus:bg-white/[0.05] focus:ring-1 focus:ring-[#2bd9b5]/30 focus:outline-none transition"
          />
        </FormField>
      </div>

      {/* 2. Inquiry Type Dropdown */}
      <FormField id="contact-project-type" label="Inquiry Topic" error={errors.projectType?.message}>
        <div className="relative">
          <select
            {...register('projectType')}
            id="contact-project-type"
            aria-describedby={errors.projectType?.message ? 'contact-project-type-error' : undefined}
            aria-invalid={!!errors.projectType?.message}
            className="w-full appearance-none rounded-xl border border-white/10 bg-[#0f1219] px-4 py-3 text-sm text-[#f2f3f7] focus:border-[#2bd9b5]/70 focus:ring-1 focus:ring-[#2bd9b5]/30 focus:outline-none transition pr-10"
          >
            {projectTypeOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0f1219] text-[#f2f3f7]">
                {opt}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <ChevronDown size={16} />
          </span>
        </div>
      </FormField>

      {/* 3. Message Area */}
      <FormField id="contact-message" label="Your Message" error={errors.message?.message}>
        <textarea
          {...register('message')}
          id="contact-message"
          rows={5}
          placeholder="Share details about the role, project goals, timeline, or engineering inquiry..."
          aria-describedby={errors.message?.message ? 'contact-message-error' : undefined}
          aria-invalid={!!errors.message?.message}
          className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#2bd9b5]/70 focus:bg-white/[0.05] focus:ring-1 focus:ring-[#2bd9b5]/30 focus:outline-none transition"
        />
      </FormField>

      {/* Feedback Banner */}
      {status.kind !== 'idle' && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs font-medium ${
            status.kind === 'ok'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              : 'border-red-500/30 bg-red-500/10 text-red-300'
          }`}
        >
          {status.kind === 'ok'
            ? <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            : <XCircle size={16} className="shrink-0 mt-0.5" />}
          <div>
            <p>{status.message}</p>
            {status.draftHref && (
              <a href={status.draftHref} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
                <Mail size={16} aria-hidden="true" /> Open email app
              </a>
            )}
          </div>
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-2">
        <button
          disabled={isSubmitting || isSending}
          className="button primary min-w-[200px] justify-center rounded-xl py-3 px-6 text-xs font-semibold"
          type="submit"
        >
          {isSubmitting || isSending ? (
            <>
              <LoaderCircle className="animate-spin" size={16} />
              <span>Sending message...</span>
            </>
          ) : (
            <>
              <Send size={15} />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  )
}

function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  const errorId = `${id}-error`

  return (
    <div className="block min-w-0">
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-[#aeb6c3] mb-2">
        {label}
      </label>
      {children}
      {error && (
        <span id={errorId} role="alert" className="mt-1.5 block text-xs font-medium text-red-300">
          {error}
        </span>
      )}
    </div>
  )
}
