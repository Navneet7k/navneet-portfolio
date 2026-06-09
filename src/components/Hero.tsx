'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const ROLES = [
  'Flutter Developer',
  'Full-Stack Engineer',
  'Mobile App Builder',
  'Product Developer',
]

function useTypewriter(words: string[]) {
  const [idx, setIdx] = useState(0)
  const [sub, setSub] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [text, setText] = useState('')

  useEffect(() => {
    const word = words[idx]
    if (!deleting && sub === word.length) {
      const t = setTimeout(() => setDeleting(true), 1800)
      return () => clearTimeout(t)
    }
    if (deleting && sub === 0) {
      setDeleting(false)
      setIdx((i) => (i + 1) % words.length)
      return
    }
    const t = setTimeout(
      () => {
        setSub((s) => s + (deleting ? -1 : 1))
        setText(word.substring(0, sub + (deleting ? -1 : 1)))
      },
      deleting ? 38 : 82,
    )
    return () => clearTimeout(t)
  }, [sub, idx, deleting, words])

  return text
}

const STATS = [
  { value: '10+', label: 'Shipped Products' },
  { value: '3+', label: 'Platforms' },
  { value: '15+', label: 'Core Features' },
]

const STACK_LABELS = [
  'Flutter', 'Next.js', 'FastAPI', 'Firebase',
  'Kotlin', 'PostgreSQL', 'Gemini AI', 'Railway',
]

export default function Hero() {
  const role = useTypewriter(ROLES)

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/[0.07] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-500/[0.07] blur-[120px] pointer-events-none" />

      {/* Subtle scan line */}
      <div
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent pointer-events-none animate-scan-line"
        style={{ top: '20%' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Status badge */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-green-500/25 bg-green-500/[0.06] text-green-400 text-sm font-mono">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for freelance work
            </span>
          </motion.div>

          {/* Dev tag */}
          <motion.p variants={item} className="font-mono text-slate-500 text-sm mb-3 tracking-widest">
            {'{ full_stack_developer }'}
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={item}
            className="font-display font-bold text-6xl md:text-8xl tracking-tight mb-4 leading-none"
          >
            <span className="text-grad-cyan">Navneet</span>
            <br />
            <span className="text-white">Krishna</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            variants={item}
            className="font-mono text-lg md:text-2xl text-cyan-400 h-9 mb-6 flex items-center gap-0.5"
          >
            <span>{role}</span>
            <span className="animate-blink w-0.5 h-6 bg-cyan-400 inline-block ml-0.5" />
          </motion.div>

          {/* Pitch */}
          <motion.p
            variants={item}
            className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            I build products people actually use — from live-data travel intelligence apps
            to enterprise digital signage platforms. Every line of code ships to real users.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-4 justify-center mb-16">
            <a
              href="#kerala-weekends"
              className="px-8 py-3.5 rounded-xl bg-cyan-500 text-black font-semibold text-sm hover:bg-cyan-400 transition-all duration-200 hover:shadow-[0_0_28px_rgba(6,182,212,0.45)] active:scale-95"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-xl border border-cyan-500/35 text-cyan-400 font-semibold text-sm hover:border-cyan-500/70 hover:bg-cyan-500/[0.07] transition-all duration-200 active:scale-95"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={item} className="flex justify-center gap-10 md:gap-16 mb-16">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-white">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1 font-mono tracking-wide">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Stack pills */}
          <motion.div variants={item} className="flex flex-wrap justify-center gap-2">
            {STACK_LABELS.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-xs font-mono rounded-full border border-white/[0.07] text-slate-500 hover:text-slate-300 hover:border-white/15 transition-colors duration-200"
              >
                {s}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
      >
        <span className="text-xs font-mono tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-px h-8 bg-gradient-to-b from-cyan-500/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
