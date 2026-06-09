'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const ADMIN_SCREENS = [
  { src: '/screenshots/ss/admin_dashboard.png', label: 'Dashboard' },
  { src: '/screenshots/ss/admin_tvlist.png', label: 'TV Devices' },
  { src: '/screenshots/ss/admin_addtv.png', label: 'Add TV' },
  { src: '/screenshots/ss/admin_layout.png', label: 'Layout Setup' },
  { src: '/screenshots/ss/admin_menus.png', label: 'Menus' },
  { src: '/screenshots/ss/admin_media.png', label: 'Media Library' },
  { src: '/screenshots/ss/admin_billing.png', label: 'Billing' },
]

const FEATURES = [
  {
    icon: '⚡',
    title: 'Under-a-Second Updates',
    desc: 'Change a price, swap a banner, add a menu item — it appears on the display before you put your phone down. Firestore real-time sync pushes every change instantly.',
  },
  {
    icon: '🍽️',
    title: '7 Menu Templates',
    desc: 'Dark Elegant, Café Warm, Fast Food, Hypermarket, Image Grid, Meal Time, and more — each designed for a specific type of business, ready out of the box.',
  },
  {
    icon: '⏰',
    title: 'Time-of-Day Scheduling',
    desc: 'Configure breakfast, lunch, and dinner content once. Screens switch automatically at the right time — no one needs to remember to change anything.',
  },
  {
    icon: '📺',
    title: 'Split Screen Layouts',
    desc: 'Divide any display into two independent zones — left/right or top/bottom. Each zone gets its own content, display mode, and schedule.',
  },
  {
    icon: '🌐',
    title: 'Works on Any Screen',
    desc: 'Android TV, Samsung Smart TV (Tizen), or any web browser. One admin panel controls every display, regardless of which platform it runs on.',
  },
  {
    icon: '💳',
    title: 'Tiered Subscription Plans',
    desc: 'Free → Starter → Business → Enterprise. Each tier unlocks more screens, storage, and features. Superuser and reseller panels included for multi-tenant management.',
  },
]

const PLATFORMS = [
  { icon: '📺', label: 'Android TV', status: 'live' },
  { icon: '🖥️', label: 'Samsung Tizen', status: 'live' },
  { icon: '🌐', label: 'Web Browser', status: 'live' },
  { icon: '📱', label: 'LG webOS', status: 'soon' },
]

const MOCKUPS = [
  { src: '/screenshots/ss/mockup_restaurant.png', label: 'Restaurant' },
  { src: '/screenshots/ss/mockup_cafe.png', label: 'Café' },
  { src: '/screenshots/ss/mockup_gym.png', label: 'Gym & Fitness' },
]

function LaptopFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full">
      {/* Screen bezel */}
      <div
        style={{
          background: 'linear-gradient(160deg, #1c1c2e 0%, #0f0f1c 100%)',
          borderRadius: '12px 12px 0 0',
          padding: '10px 10px 0',
          border: '2px solid rgba(255,255,255,0.09)',
          borderBottom: 'none',
          boxShadow: '0 -4px 60px rgba(139,92,246,0.08)',
        }}
      >
        {/* Browser chrome */}
        <div
          style={{
            background: 'rgba(255,255,255,0.025)',
            borderRadius: '6px 6px 0 0',
            padding: '7px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 8,
          }}
        >
          {['#ff5f57', '#ffbd2e', '#28c840'].map((c) => (
            <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
          ))}
          <div
            style={{
              flex: 1, height: 16,
              background: 'rgba(255,255,255,0.04)',
              borderRadius: 4,
              marginLeft: 8,
            }}
          />
        </div>
        {/* Screenshot */}
        <div style={{ overflow: 'hidden', borderRadius: '4px 4px 0 0' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={src}
                alt={alt}
                width={1290}
                height={832}
                className="w-full h-auto block"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {/* Laptop base */}
      <div
        style={{
          height: 14,
          background: 'linear-gradient(135deg, #222238 0%, #181826 100%)',
          borderRadius: '0 0 4px 4px',
          border: '2px solid rgba(255,255,255,0.07)',
          borderTop: 'none',
        }}
      />
      <div
        style={{
          width: '115%',
          marginLeft: '-7.5%',
          height: 7,
          background: 'linear-gradient(135deg, #2a2a40, #1a1a28)',
          borderRadius: '0 0 10px 10px',
          border: '1px solid rgba(255,255,255,0.05)',
          borderTop: 'none',
        }}
      />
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

export default function SwiftSignage() {
  const [activeAdmin, setActiveAdmin] = useState(0)

  return (
    <section id="swift-signage" className="relative py-28 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 -right-32 w-[580px] h-[580px] rounded-full bg-violet-500/[0.05] blur-[150px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-violet-500/50 text-xs mb-4 tracking-[0.2em] uppercase"
        >
          // 02 &nbsp; SaaS Platform
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h2 className="font-display font-bold text-5xl md:text-7xl text-grad-purple leading-none">
              Swift Signage
            </h2>
            <span className="self-start mt-3 px-3 py-1.5 text-xs font-mono rounded-full border border-violet-400/40 bg-violet-500/10 text-violet-300 tracking-widest uppercase">
              SaaS
            </span>
          </div>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            A multi-tenant SaaS platform for digital signage. Businesses sign up, link their
            screens, and manage all their content from one dashboard — with changes appearing
            on every display in under a second.
          </p>

          {/* CTA links */}
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="https://swiftsign-landing.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.08))',
                border: '1px solid rgba(139,92,246,0.35)',
                color: '#c4b5fd',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(139,92,246,0.15))' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.08))' }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              Visit Website
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.pawts.swiftsignage"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.10), rgba(139,92,246,0.05))',
                border: '1px solid rgba(139,92,246,0.25)',
                color: '#a78bfa',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, rgba(139,92,246,0.20), rgba(139,92,246,0.12))' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, rgba(139,92,246,0.10), rgba(139,92,246,0.05))' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-11.54L13.1 8.76 3.18 23.76zm17.14-10.96c.4-.23.68-.64.68-1.12s-.28-.89-.68-1.12L18.1 9.4l-3.22 3.22 3.22 3.22 2.22-1.04zM1.37.22C1.03.41.8.77.8 1.2v21.6c0 .43.23.79.57.98l.1.05 12.1-12.1v-.28L1.47.17l-.1.05zm10.05 11.33L3.18.24l9.92 14.99-1.68-3.68z"/>
              </svg>
              Android TV App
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
          {['Next.js 15', 'Kotlin + Jetpack Compose', 'Firebase', 'Firestore', 'Samsung Tizen', 'Vercel'].map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 text-xs font-mono rounded-full border border-violet-500/20 text-violet-400/70 bg-violet-500/[0.04] hover:border-violet-500/40 transition-colors"
            >
              {t}
            </span>
          ))}
        </motion.div>

        {/* ── Two-column: Laptop + Features ── */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start mb-20">

          {/* Laptop mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:sticky lg:top-24"
          >
            <LaptopFrame
              src={ADMIN_SCREENS[activeAdmin].src}
              alt={ADMIN_SCREENS[activeAdmin].label}
            />
            {/* Tab switcher */}
            <div className="flex flex-wrap gap-1.5 mt-5 justify-center">
              {ADMIN_SCREENS.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setActiveAdmin(i)}
                  className={`px-3 py-1.5 text-[11px] font-mono rounded-full transition-all duration-200 ${
                    i === activeAdmin
                      ? 'bg-violet-500/15 text-violet-300 border border-violet-500/35'
                      : 'text-slate-500 hover:text-slate-300 border border-transparent hover:border-white/10'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </motion.div>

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
                  borderColor: 'rgba(139,92,246,0.35)',
                  boxShadow: '0 0 24px rgba(139,92,246,0.07)',
                  y: -2,
                }}
                className="p-5 rounded-2xl card-glass cursor-default transition-all duration-300 group"
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors duration-200">
                  {f.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Real-world deployments ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center font-mono text-[11px] text-slate-500 mb-6 tracking-[0.2em] uppercase">
            // Deployed in real environments
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {MOCKUPS.map((m) => (
              <motion.div
                key={m.src}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden group cursor-default"
              >
                <Image
                  src={m.src}
                  alt={m.label}
                  width={800}
                  height={533}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-0 border border-white/0 group-hover:border-violet-500/20 rounded-2xl transition-colors duration-300" />
                <span className="absolute bottom-4 left-4 text-white text-sm font-semibold">{m.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Platform support ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {PLATFORMS.map((p) => (
            <div
              key={p.label}
              className="flex items-center gap-3 px-5 py-3.5 rounded-xl card-glass"
            >
              <span className="text-xl">{p.icon}</span>
              <div>
                <div className="text-sm font-medium text-white">{p.label}</div>
                <div className={`text-xs flex items-center gap-1 ${p.status === 'live' ? 'text-green-400' : 'text-slate-500'}`}>
                  {p.status === 'live' && (
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400" />
                  )}
                  {p.status === 'live' ? 'Live' : 'Coming soon'}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ── TV display showcase ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16"
        >
          <p className="text-center font-mono text-[11px] text-slate-500 mb-6 tracking-[0.2em] uppercase">
            // Display templates
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { src: '/screenshots/ss/tv_hypermarket2.png', label: 'Hypermarket — Supermarket template' },
              { src: '/screenshots/ss/tv_seafood.png', label: 'Seafood Restaurant — Dark Elegant template' },
            ].map((item) => (
              <div key={item.src} className="relative rounded-2xl overflow-hidden group">
                <Image
                  src={item.src}
                  alt={item.label}
                  width={870}
                  height={576}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white text-xs font-mono">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
