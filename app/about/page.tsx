import type { Metadata } from 'next'
import { Github, Linkedin, ExternalLink, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { primaryDegree } from '@/data/education'
import SectionLabel from '@/components/ui/SectionLabel'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn more about Sai Praveen Korubilli — AI/ML Engineer and Full Stack Developer based in Andhra Pradesh, India.',
}

export default function AboutPage() {
  return (
    <div className="pt-[72px]">
      {/* Hero */}
      <section className="border-b border-ivory/[0.07] section-padding">
        <div className="container-wide">
          <SectionLabel className="mb-10">About</SectionLabel>
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-14 items-start">
            <div>
              <h1
                className="font-serif font-normal text-ivory leading-tight mb-6"
                style={{
                  fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
                  letterSpacing: '-0.03em',
                }}
              >
                Beyond
                <br />
                <span className="italic text-gold/90">the code.</span>
              </h1>
              <p className="font-sans text-base md:text-lg text-muted leading-relaxed max-w-xl">
                I&apos;m Sai Praveen Korubilli — an AI/ML Engineer and Full Stack Developer
                building intelligent systems and digital experiences.
              </p>
            </div>
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <MapPin size={14} className="text-gold/60" />
                <span className="font-mono text-xs text-muted tracking-wider">
                  {profile.location}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-mono text-xs text-muted hover:text-ivory tracking-wider transition-colors"
                >
                  <Github size={14} className="text-gold/60" />
                  github.com/saipraveen-k
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-mono text-xs text-muted hover:text-ivory tracking-wider transition-colors"
                >
                  <Linkedin size={14} className="text-gold/60" />
                  LinkedIn
                </a>
                <a
                  href={profile.unstop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-mono text-xs text-muted hover:text-ivory tracking-wider transition-colors"
                >
                  <ExternalLink size={14} className="text-gold/60" />
                  Unstop Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="section-padding border-b border-ivory/[0.07]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2
                className="font-serif font-normal text-ivory leading-tight"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', letterSpacing: '-0.02em' }}
              >
                Who I am
              </h2>
            </div>
            <div className="space-y-5">
              <p className="font-sans text-base text-muted leading-relaxed">
                I&apos;m a third-year B.Tech student in Artificial Intelligence and Machine
                Learning at Aditya University, Andhra Pradesh. My academic journey runs
                alongside a minor stream in Cognitive Analysis and a minor degree in Quantum
                Computing — reflecting a curiosity that extends beyond a single discipline.
              </p>
              <p className="font-sans text-base text-muted leading-relaxed">
                My engineering work spans the full spectrum from raw data to deployed
                applications. I build ML pipelines, fine-tune language models, design agentic
                AI systems, and develop full-stack products that people can actually use.
                Whether it&apos;s healthcare AI, geospatial intelligence, pharmaceutical
                research acceleration, or productivity systems — I gravitate toward domains
                where the problem is real and the stakes are meaningful.
              </p>
              <p className="font-sans text-base text-muted leading-relaxed">
                I compete in hackathons regularly — winning at TerraTHON 2026 (1st place),
                achieving Rank 1 in EY Techathon 6.0 Round 1, reaching the preliminary
                round of IEEE YESIST12 2026, and placing Top 10 in HackSpirit 2025. These
                aren&apos;t just competitions for me — they&apos;re the environments where
                ideas become working prototypes under real constraints.
              </p>
              <p className="font-sans text-base text-muted leading-relaxed">
                Outside of technical work, I founded NextGen Builders, a community for
                developers and engineers who want to learn collaboratively and build things
                together. I believe engineering communities are as important as the technology
                itself.
              </p>
              <blockquote className="border-l-2 border-gold/40 pl-5 mt-6">
                <p className="font-serif italic text-muted text-base leading-relaxed">
                  &ldquo;{profile.philosophy}&rdquo;
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="section-padding border-b border-ivory/[0.07] bg-secondary">
        <div className="container-wide">
          <h2
            className="font-serif font-normal text-ivory leading-tight mb-10"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', letterSpacing: '-0.02em' }}
          >
            What I focus on
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Machine Learning & NLP',
                desc: 'Building classification, regression, and language models from data to production. Applying NLP to practical document and text analysis challenges.',
              },
              {
                title: 'Generative AI',
                desc: 'Working with large language models, prompt engineering, RAG architectures, and LangChain pipelines to build AI-powered applications.',
              },
              {
                title: 'Agentic AI Systems',
                desc: 'Designing multi-agent architectures where specialized AI workers decompose, research, and synthesize — going beyond simple chatbots.',
              },
              {
                title: 'Full Stack Development',
                desc: 'Building end-to-end applications with Next.js, React, Firebase, Supabase, and FastAPI. Products that work, not just prototypes.',
              },
              {
                title: 'Data Science',
                desc: 'Turning raw data into insight through EDA, feature engineering, clustering, and modeling with Python, Pandas, and Scikit-learn.',
              },
              {
                title: 'Product Thinking',
                desc: 'Understanding the problem before writing code. Building technology that solves real problems for real people, not just impressive demos.',
              },
            ].map((area) => (
              <div key={area.title} className="border border-ivory/[0.07] p-6">
                <h3 className="font-mono text-xs text-gold tracking-widest uppercase mb-3">
                  {area.title}
                </h3>
                <p className="font-sans text-sm text-muted leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education quick view */}
      <section className="section-padding">
        <div className="container-wide">
          <h2
            className="font-serif font-normal text-ivory leading-tight mb-8"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', letterSpacing: '-0.02em' }}
          >
            Education
          </h2>
          <div className="border border-ivory/[0.07] p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div>
                <h3 className="font-serif text-xl text-ivory font-normal mb-1">
                  {primaryDegree.institution}
                </h3>
                <p className="font-mono text-xs text-gold tracking-widest uppercase mb-3">
                  {primaryDegree.degree} · {primaryDegree.field}
                </p>
                <p className="font-sans text-sm text-muted">
                  Currently in {primaryDegree.currentYear} · CGPA: {primaryDegree.cgpa}
                </p>
              </div>
              <div className="font-mono text-xs text-muted tracking-wider">
                {primaryDegree.duration}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
