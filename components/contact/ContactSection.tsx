'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, Linkedin, ExternalLink, Send, Mail, CheckCircle, AlertCircle } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { profile } from '@/data/profile'

type FormState = 'idle' | 'sending' | 'success' | 'error'

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return

    // Mailto fallback — opens user's email client with pre-filled fields
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    const mailtoHref = `mailto:${profile.email}?subject=${subject}&body=${body}`
    window.location.href = mailtoHref

    setFormState('success')
    setForm({ name: '', email: '', message: '' })
  }

  const socialLinks = [
    { label: 'GitHub', href: profile.github, icon: Github },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
    { label: 'Unstop', href: profile.unstop, icon: ExternalLink },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className="relative section-padding border-t border-ivory/[0.07]"
    >
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <SectionLabel index="08" className="mb-4">
            Contact
          </SectionLabel>
          <h2
            className="font-serif font-normal text-ivory leading-tight max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}
          >
            Have an interesting problem to solve?
          </h2>
          <p className="mt-4 font-sans text-base text-muted max-w-lg">
            Let&apos;s connect, collaborate, and build something meaningful.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-12 lg:gap-20">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            {formState === 'success' ? (
              <div className="border border-gold/20 p-8 flex flex-col items-center gap-4 text-center">
                <CheckCircle size={28} className="text-gold" />
                <h3 className="font-serif text-xl text-ivory">Message ready to send</h3>
                <p className="font-sans text-sm text-muted">
                  Your email client has been opened with the message pre-filled. Send it
                  whenever you&apos;re ready.
                </p>
                <button
                  onClick={() => setFormState('idle')}
                  className="font-mono text-2xs text-gold tracking-widest uppercase hover:text-ivory transition-colors duration-200 mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-2xs text-muted tracking-wider uppercase mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-secondary border border-ivory/[0.1] px-4 py-3 font-sans text-sm text-ivory placeholder:text-muted/40 focus:outline-none focus:border-gold/40 transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-2xs text-muted tracking-wider uppercase mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-secondary border border-ivory/[0.1] px-4 py-3 font-sans text-sm text-ivory placeholder:text-muted/40 focus:outline-none focus:border-gold/40 transition-colors duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-2xs text-muted tracking-wider uppercase mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea..."
                    className="w-full bg-secondary border border-ivory/[0.1] px-4 py-3 font-sans text-sm text-ivory placeholder:text-muted/40 focus:outline-none focus:border-gold/40 transition-colors duration-200 resize-none"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <p className="font-mono text-2xs text-muted/40 tracking-wider">
                    Opens your email client
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 px-6 py-3 bg-ivory text-primary font-sans text-sm font-medium hover:bg-gold transition-colors duration-250"
                  >
                    Send Message
                    <Send size={14} />
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="space-y-8"
          >
            {/* Direct email */}
            <div>
              <p className="label-text mb-3">Direct Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 font-sans text-sm text-muted hover:text-ivory transition-colors duration-200 group"
              >
                <Mail size={15} className="text-gold/60 group-hover:text-gold transition-colors duration-200" />
                {profile.email}
              </a>
            </div>

            {/* Profiles */}
            <div>
              <p className="label-text mb-3">Profiles</p>
              <div className="space-y-3">
                {socialLinks.map((s) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 font-sans text-sm text-muted hover:text-ivory transition-colors duration-200 group"
                    >
                      <Icon
                        size={15}
                        className="text-gold/60 group-hover:text-gold transition-colors duration-200"
                      />
                      {s.label}
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Response note */}
            <div className="border border-ivory/[0.07] p-5">
              <p className="font-sans text-sm text-muted leading-relaxed">
                I&apos;m open to internship opportunities, collaborations, and interesting
                project conversations. Feel free to reach out about anything AI, ML, or
                full-stack related.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
