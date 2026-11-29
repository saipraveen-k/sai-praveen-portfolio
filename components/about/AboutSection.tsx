'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { profile } from '@/data/profile'

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 0.6, ease: 'easeOut' as const, delay },
  })

  return (
    <section
      id="about"
      ref={ref}
      className="relative section-padding border-t border-ivory/[0.07]"
    >
      <div className="container-wide">
        {/* Top row */}
        <motion.div {...anim(0)} className="flex items-center justify-between mb-14">
          <SectionLabel index="02">About</SectionLabel>
          <span className="font-mono text-2xs text-muted/30 tracking-widest hidden md:block">
            Andhra Pradesh, India
          </span>
        </motion.div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20">
          {/* Left: Heading */}
          <motion.div {...anim(0.1)} className="lg:sticky lg:top-28 lg:self-start">
            <h2
              className="font-serif font-normal text-ivory leading-tight mb-6"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}
            >
              Beyond
              <br />
              <span className="italic text-gold/90">the code.</span>
            </h2>
            <blockquote className="border-l-2 border-gold/40 pl-5 mt-8">
              <p className="font-serif italic text-muted text-base md:text-lg leading-relaxed">
                &ldquo;{profile.philosophy}&rdquo;
              </p>
            </blockquote>
          </motion.div>

          {/* Right: Content */}
          <motion.div {...anim(0.2)} className="space-y-6">
            <p className="font-sans text-base text-muted leading-relaxed">
              I&apos;m Sai Praveen Korubilli, an AI/ML Engineer and Full Stack Developer
              pursuing a B.Tech in Artificial Intelligence and Machine Learning at Aditya
              University, Andhra Pradesh.
            </p>
            <p className="font-sans text-base text-muted leading-relaxed">
              My work sits at the intersection of artificial intelligence and practical
              software engineering — from building generative AI pipelines and agentic
              systems, to developing full-stack applications that solve real problems. I
              believe the best technology is purposeful: intelligent ideas applied with
              care.
            </p>
            <p className="font-sans text-base text-muted leading-relaxed">
              I&apos;ve built across domains — healthcare AI, geospatial intelligence,
              pharmaceutical research acceleration, university management systems, and
              e-commerce. Each project is an opportunity to push my understanding of both
              the technical and product dimensions of a problem.
            </p>
            <p className="font-sans text-base text-muted leading-relaxed">
              Beyond coding, I compete in hackathons, explore quantum computing as a minor
              stream, and lead NextGen Builders — a community for people who want to learn
              and build together. I&apos;m driven by curiosity and the belief that the right
              combination of AI and software can meaningfully change how problems are solved.
            </p>

            {/* Focus areas */}
            <div className="pt-4 grid grid-cols-2 gap-3">
              {[
                'Machine Learning & NLP',
                'Generative AI / LLMs',
                'Agentic AI Systems',
                'Full Stack Development',
                'Data Science',
                'Product Development',
              ].map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 font-mono text-2xs text-muted tracking-wider"
                >
                  <span className="w-1 h-1 bg-gold rounded-full flex-shrink-0" />
                  {area}
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-mono text-2xs text-gold tracking-widest uppercase hover:gap-3 transition-all duration-200"
              >
                Read more about me
                <ArrowRight size={12} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
