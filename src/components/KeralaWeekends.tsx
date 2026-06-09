'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const SCREENS = [
  { src: '/screenshots/kw/home_mood.jpeg', label: 'Discover' },
  { src: '/screenshots/kw/home_spots.jpeg', label: 'Trending' },
  { src: '/screenshots/kw/home_list.jpeg', label: 'Rankings' },
  { src: '/screenshots/kw/detail_vibe.jpeg', label: 'Vibe' },
  { src: '/screenshots/kw/detail_signals.jpeg', label: 'Signals' },
  { src: '/screenshots/kw/itinerary_plan.jpeg', label: 'Plan' },
  { src: '/screenshots/kw/itinerary_timeline.jpeg', label: 'Itinerary' },
  { src: '/screenshots/kw/map_monsoon.jpeg', label: 'Map' },
  { src: '/screenshots/kw/my_trips.jpeg', label: 'My Trips' },
]

const FEATURES = [
  {
    icon: '🔴',
    title: 'Live Trend Intelligence',
    desc: 'Reads 8 live signals — search trends, travel videos, community discussions, weather — and ranks every destination by how worth-it it actually is right now, not last month.',
  },
  {
    icon: '🌈',
    title: 'Mood Matching',
    desc: 'Pick your vibe: Monsoon Magic, Hills & Mist, Beaches & Backwaters, or Hidden Gems. The entire app refilters instantly to match what you feel like doing.',
  },
  {
    icon: '💎',
    title: 'Beat the Crowd',
    desc: 'Surfaces trending destinations that are still uncrowded. Get there before everyone else discovers it — and keep your weekend peaceful.',
  },
  {
    icon: '🗺️',
    title: 'AI Itinerary Builder',
    desc: 'Tell it when you\'re starting. It builds a full time-blocked day plan from your GPS — food stops, travel gaps, must-see spots, and insider tips included.',
  },
  {
    icon: '📍',
    title: 'Spot Intelligence',
    desc: 'Discovers rising micro-spots — waterfalls, viewpoints, trails — before they go viral. Each scored by how fast it\'s gaining attention across the internet right now.',
  },
  {
    icon: '🌦️',
    title: 'Weather-Aware Planning',
    desc: 'Outdoor spots rank higher on clear days. Monsoon destinations surface when it\'s raining. Your itinerary automatically adapts to the actual forecast.',
  },
]

const SIGNALS = [
  { icon: '🔍', label: 'Search Trends' },
  { icon: '▶️', label: 'Travel Videos' },
  { icon: '🌦️', label: 'Live Weather' },
  { icon: '💬', label: 'Reddit Buzz' },
  { icon: '⭐', label: 'Review Activity' },
]

function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="relative mx-auto select-none"
      style={{ width: 240 }}
    >
      <div
        style={{
          background: 'linear-gradient(160deg, #1e1e2e 0%, #12121e 100%)',
          borderRadius: 46,
          padding: '10px 7px 8px',
          border: '1.5px solid rgba(255,255,255,0.11)',
          boxShadow:
            '0 50px 100px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 0 60px rgba(245,158,11,0.08)',
        }}
      >
        {/* Notch */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 72,
            height: 22,
            background: '#0a0a14',
            borderRadius: '0 0 16px 16px',
            zIndex: 10,
          }}
        />
        {/* Screen */}
        <div style={{ borderRadius: 36, overflow: 'hidden', background: '#000', minHeight: 490 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <Image
                src={src}
                alt={alt}
                width={720}
                height={1560}
                className="w-full h-auto block"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Home bar */}
        <div
          style={{
            width: 64,
            height: 4,
            background: 'rgba(255,255,255,0.28)',
            borderRadius: 2,
            margin: '8px auto 3px',
          }}
        />
      </div>
    </div>
  )
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: 'easeOut' },
  }),
}

export default function KeralaWeekends() {
  const [active, setActive] = useState(0)

  return (
    <section id="kerala-weekends" className="relative py-28 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 -left-32 w-[580px] h-[580px] rounded-full bg-amber-500/[0.05] blur-[150px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-amber-500/50 text-xs mb-4 tracking-[0.2em] uppercase"
        >
          // 01 &nbsp; Mobile Application
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <h2 className="font-display font-bold text-5xl md:text-7xl text-grad-amber mb-4 leading-none">
            Kerala Weekends
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            An app that tells you <em className="text-white not-italic font-medium">exactly</em> which Kerala
            destination is worth visiting this weekend — and plans the perfect day for you, in seconds.
          </p>

          {/* CTA links */}
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="https://play.google.com/store/apps/details?id=com.keralaweeknds.kerala_weekends"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.08))',
                border: '1px solid rgba(245,158,11,0.35)',
                color: '#fbbf24',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(245,158,11,0.15))' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.08))' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-11.54L13.1 8.76 3.18 23.76zm17.14-10.96c.4-.23.68-.64.68-1.12s-.28-.89-.68-1.12L18.1 9.4l-3.22 3.22 3.22 3.22 2.22-1.04zM1.37.22C1.03.41.8.77.8 1.2v21.6c0 .43.23.79.57.98l.1.05 12.1-12.1v-.28L1.47.17l-.1.05zm10.05 11.33L3.18.24l9.92 14.99-1.68-3.68z"/>
              </svg>
              Google Play
            </a>
          </div>
        </motion.div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-16"
        >
          {['Flutter', 'FastAPI', 'Gemini AI', 'PostgreSQL', 'Railway', 'Shorebird OTA'].map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 text-xs font-mono rounded-full border border-amber-500/20 text-amber-400/70 bg-amber-500/[0.04] hover:border-amber-500/40 transition-colors"
            >
              {t}
            </span>
          ))}
        </motion.div>

        {/* ── Two-column: Features + Phone ── */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start mb-20">

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{
                  borderColor: 'rgba(245,158,11,0.35)',
                  boxShadow: '0 0 24px rgba(245,158,11,0.07)',
                  y: -2,
                }}
                className="p-5 rounded-2xl card-glass cursor-default transition-all duration-300 group"
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-2 group-hover:text-amber-300 transition-colors duration-200">
                  {f.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Phone showcase */}
          <div className="flex flex-col items-center gap-5 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="animate-float"
            >
              <PhoneFrame src={SCREENS[active].src} alt={SCREENS[active].label} />
            </motion.div>

            {/* Dot indicators */}
            <div className="flex gap-1.5">
              {SCREENS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={SCREENS[i].label}
                />
              ))}
            </div>

            {/* Thumbnail row */}
            <div className="flex gap-2 overflow-x-auto pb-1 max-w-[280px] scrollbar-none">
              {SCREENS.map((s, i) => (
                <button
                  key={s.src}
                  onClick={() => setActive(i)}
                  className={`relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-200 ${
                    i === active
                      ? 'ring-2 ring-amber-400 ring-offset-1 ring-offset-dark scale-105'
                      : 'opacity-40 hover:opacity-70'
                  }`}
                  style={{ width: 38, height: 82 }}
                >
                  <Image
                    src={s.src}
                    alt={s.label}
                    width={38}
                    height={82}
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── How the intelligence works ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-amber-500/[0.14] bg-amber-500/[0.03] p-7 md:p-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-2xl">⚡</span>
            <h3 className="text-lg font-display font-semibold text-white">
              How the intelligence works
            </h3>
            <span className="ml-auto px-3 py-1 text-[11px] font-mono rounded-full border border-amber-500/20 text-amber-400/70">
              no tech jargon
            </span>
          </div>

          {/* Signal pipeline */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {SIGNALS.map((s, i) => (
              <span key={s.label} className="contents">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] text-sm text-slate-300">
                  <span>{s.icon}</span>
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
                {i < SIGNALS.length - 1 && (
                  <span className="text-amber-500/30 text-lg font-mono">→</span>
                )}
              </span>
            ))}
            <span className="text-amber-500/30 text-lg font-mono">→</span>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/[0.12] border border-amber-500/25 text-sm font-semibold text-amber-300">
              <span>🏆</span>
              Weekend Score
            </div>
          </div>

          <p className="text-slate-500 text-sm leading-relaxed">
            Every signal is weighted by recency and intensity. A destination spiking on YouTube
            today outranks one that was popular last month. The score refreshes automatically —
            so what you see is always current, never stale.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
