'use client';

import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, BrainCircuit, Layers3, Sparkles, ExternalLink, Terminal, Trophy, GraduationCap, Globe2 } from 'lucide-react';
import { useState } from 'react';

const Scene = dynamic(() => import('./scene'), { ssr: false, loading: () => <div className="scene-placeholder" /> });
const projects = [
  { number: '01', name: 'IntentIQ', type: 'AI · DISCOVERY ENGINE', desc: 'A personalized multi-intent product discovery engine designed to understand what people mean, not just what they type.', stack: ['FastAPI', 'Next.js', 'FAISS', 'SentenceTransformers'], color: 'violet', status: 'FEATURED BUILD', href: '#' },
  { number: '02', name: 'CyberGuard AI', type: 'AI · CYBERSECURITY', desc: 'An AI-powered cybersecurity concept focused on making digital threat awareness more accessible and actionable.', stack: ['Python', 'Machine Learning', 'AI'], color: 'blue', status: 'HACKATHON PROJECT', href: '#' },
  { number: '03', name: 'TruthLens AI', type: 'AI · TRUST & SAFETY', desc: 'A platform concept exploring how AI can help people evaluate online information and navigate digital content with confidence.', stack: ['AI', 'Python', 'Docker'], color: 'pink', status: 'DEPLOYED PROJECT', href: '#' },
  { number: '04', name: 'Aditya Activity Hub', type: 'FULL STACK · EDUCATION', desc: 'A student activity management platform for events, participation, certifications and achievement tracking.', stack: ['Next.js', 'Firebase', 'Firestore'], color: 'amber', status: 'PRODUCT BUILD', href: '#' },
  { number: '05', name: 'MedInsight AI', type: 'AI · HEALTHCARE CONCEPT', desc: 'An exploration of AI-assisted health information workflows and clearer access to useful insights.', stack: ['Python', 'Machine Learning', 'AI'], color: 'green', status: 'AI PROJECT', href: '#' },
  { number: '06', name: 'G-Connect', type: 'FULL STACK · COMMERCE', desc: 'A grocery e-commerce experience built to connect shoppers with a simple, intuitive digital storefront.', stack: ['Next.js', 'Firebase', 'React'], color: 'orange', status: 'WEB APPLICATION', href: '#' },
];
const skills = [
  { icon: BrainCircuit, title: 'AI & Machine Learning', items: 'Machine Learning · NLP · LLMs · Embeddings · Scikit-learn' },
  { icon: Code2, title: 'Programming', items: 'Python · JavaScript · TypeScript · Java · C · SQL' },
  { icon: Layers3, title: 'Full Stack Development', items: 'React · Next.js · FastAPI · Node.js · HTML · CSS' },
  { icon: Terminal, title: 'Tools & Platforms', items: 'Git · GitHub · Docker · PostgreSQL · Firebase · Vercel' },
];
const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } } };

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2>{note && <p>{note}</p>}
  </motion.div>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Work', '#work'], ['Skills', '#skills'], ['Journey', '#journey'], ['Contact', '#contact']];
  return <main>
    <div className="noise" />
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SAI PRAVEEN<span className="brand-sub">PORTFOLIO / 2026</span></span></a>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={closeMenu}>LET'S TALK <ArrowUpRight size={14} /></a></nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES <span className="availability-line" /></motion.div>
        <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>HELLO, I'M SAI PRAVEEN KORUBILLI</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.85 }}>Building ideas<br />into <span className="gradient-text">intelligent</span><br />experiences<span className="period">.</span></motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>I build at the intersection of AI, engineering and design — turning complex problems into useful digital experiences.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}><a className="button-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={16} /></a><a className="button-quiet" href="#about">MORE ABOUT ME <ArrowDown size={15} /></a></motion.div>
        <div className="hero-social"><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB</a><a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LINKEDIN</a><span className="hero-social-divider" /> <span>BASED IN INDIA · WORKING GLOBALLY</span></div>
      </div>
      <div className="hero-art"><div className="art-glow" /><Scene /><div className="orbit-label orbit-label-top"><span>01 / 03</span><span>CREATIVE ENGINEERING</span></div><div className="orbit-label orbit-label-bottom"><span className="tiny-cross">✳</span><span>IDEAS IN MOTION</span></div><div className="art-coordinate">17° N&nbsp; 82° E</div></div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><span /></div><span>01 — 05</span></div>
    </section>

    <section className="intro section-wrap" id="about">
      <div className="intro-aside"><span className="eyebrow"><span className="eyebrow-dot" />A LITTLE INTRODUCTION</span><span className="aside-index">01 / ABOUT</span></div>
      <div className="intro-main"><h2>Curiosity is where<br />every great build <span className="serif-italic">begins.</span></h2><div className="intro-columns"><p>I'm Sai Praveen — a developer and technology enthusiast driven by the process of turning ambitious ideas into working products. My interests span artificial intelligence, machine learning and full-stack engineering.</p><p>From experimenting with intelligent systems to building end-to-end web applications, I enjoy learning by making. I care about thoughtful engineering, meaningful details and technology that solves real problems.</p></div><a className="text-link" href="#contact">A LITTLE MORE ABOUT MY WORK <ArrowUpRight size={15} /></a></div>
    </section>

    <section className="work-section section-wrap" id="work">
      <SectionHeading eyebrow="SELECTED PROJECTS / 2024—2026" title={<>Things I've <span className="serif-italic">brought to life.</span></>} note="A selection of experiments, products and ideas shaped through code, curiosity and collaboration." />
      <div className="project-grid">{projects.map((project, i) => <motion.article key={project.number} className={`project-card project-${project.color}`} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: i % 2 * 0.1 }}>
        <div className="project-visual"><div className="project-visual-grid" /><div className="project-orb"><div className="project-orb-inner" /></div><span className="project-status">{project.status}</span><span className="project-number">{project.number}</span><div className="project-visual-caption">{project.type}</div></div>
        <div className="project-info"><div><h3>{project.name}</h3><p>{project.desc}</p></div><a href={project.href} aria-label={`Open ${project.name} project`} className="project-arrow"><ArrowUpRight size={19} /></a></div>
        <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      </motion.article>)}</div>
      <div className="work-footnote"><span>MORE BUILDS. MORE EXPERIMENTS. ALWAYS IN PROGRESS.</span><span>06 SELECTED PROJECTS</span></div>
    </section>

    <section className="skills-section section-wrap" id="skills">
      <SectionHeading eyebrow="MY TOOLKIT / CONSTANTLY EVOLVING" title={<>A versatile <span className="serif-italic">toolbox.</span></>} note="The tools I use to think, prototype, build and bring ideas into the world." />
      <div className="skills-layout"><div className="skills-lead"><div className="skills-emblem"><div className="emblem-ring ring-one"/><div className="emblem-ring ring-two"/><Sparkles size={34}/></div><p>Good tools don't replace good thinking. They help bring it to life.</p><span>LEARN · BUILD · ITERATE</span></div><div className="skill-list">{skills.map((skill, i) => <motion.div key={skill.title} className="skill-row" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}><div className="skill-icon"><skill.icon size={20}/></div><div className="skill-content"><h3>{skill.title}</h3><p>{skill.items}</p></div><span className="skill-index">0{i + 1}</span></motion.div>)}</div></div>
    </section>

    <section className="journey-section section-wrap" id="journey">
      <SectionHeading eyebrow="THE ROAD SO FAR" title={<>Always <span className="serif-italic">becoming.</span></>} note="A snapshot of the learning, building and collaborative experiences that keep me moving." />
      <div className="journey-grid"><div className="journey-card"><div className="journey-icon"><GraduationCap size={22}/></div><span className="journey-label">EDUCATION</span><h3>Technology & Computer Science</h3><p>Academic journey focused on computing, data, intelligent systems and software development.</p><span className="journey-meta">ADITYA UNIVERSITY · INDIA</span></div><div className="journey-card"><div className="journey-icon"><Trophy size={22}/></div><span className="journey-label">HACKATHONS & BUILDING</span><h3>Ideas under pressure</h3><p>Hackathon projects, collaborative problem-solving and rapid prototyping — learning by building with a team.</p><span className="journey-meta">INNOVATION · TEAMWORK · EXECUTION</span></div><div className="journey-card"><div className="journey-icon"><Globe2 size={22}/></div><span className="journey-label">WHAT'S NEXT</span><h3>Building for real impact</h3><p>Exploring opportunities to contribute to ambitious teams, sharpen my craft and ship useful products.</p><span className="journey-meta">OPEN TO OPPORTUNITIES</span></div></div>
    </section>

    <section className="contact-section" id="contact"><div className="contact-glow"/><div className="section-wrap contact-inner"><span className="eyebrow"><span className="eyebrow-dot"/>HAVE A GOOD ONE IN MIND?</span><h2>Let's make<br /><span className="gradient-text">something matter.</span></h2><p>Have a project, opportunity or interesting problem? I'd love to hear about it.</p><a className="contact-button" href="mailto:hello@example.com">START A CONVERSATION <ArrowUpRight size={17}/></a><div className="contact-socials"><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB</a><a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a><a href="mailto:hello@example.com"><Mail size={17}/> EMAIL</a></div></div></section>
    <footer className="site-footer"><a className="footer-brand" href="#home">S<span>.</span></a><span>DESIGNED & BUILT WITH INTENTION</span><span>© 2026 SAI PRAVEEN KORUBILLI</span><a href="#home">BACK TO TOP ↑</a></footer>
  </main>;
}
