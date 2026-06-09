'use client'
import { motion } from 'framer-motion'

const FEATURES = [
  {
    icon: '🏢',
    title: 'Multi-Tenant, Single Codebase',
    desc: '30+ restaurant clients, each with a fully branded Android and iOS build — icons, splash screens, colors, and Firebase config — all driven by a per-restaurant config file. Zero code duplication across clients.',
  },
  {
    icon: '🎨',
    title: '14 Custom UI Templates',
    desc: 'Fourteen distinct layouts and navigation patterns, all config-driven. Switching a restaurant\'s entire visual identity is a one-line change in the config — no branching, no separate builds.',
  },
  {
    icon: '🚀',
    title: 'Fully Automated CI/CD',
    desc: 'GitHub Actions builds the web bundle, versions it, and deploys to GitHub Pages on every push. The app picks up updates silently via Capgo OTA — with crash-safe rollback if anything goes wrong.',
  },
  {
    icon: '⚙️',
    title: 'Onboarding Automation Scripts',
    desc: 'Shell scripts extract per-restaurant assets (app ID, Firebase config, icons) from a legacy Flutter repo and scaffold the full restaurant-configs/ structure — cutting client onboarding from hours down to minutes.',
  },
  {
    icon: '📱',
    title: 'Per-Client Android Configuration',
    desc: 'Each restaurant gets its own build.gradle, AndroidManifest.xml, and google-services.json managed cleanly. Firebase FCM notifications are fully wired per client from day one.',
  },
  {
    icon: '🔄',
    title: 'OTA Updates with Rollback',
    desc: 'Live app updates reach users without a Play Store submission via Capgo. If a bad build slips through, automatic rollback restores the last known good version — zero downtime for restaurants.',
  },
]

const PIPELINE = [
  { icon: '⬆️', label: 'git push' },
  { icon: '⚡', label: 'GitHub Actions' },
  { icon: '📦', label: 'Web Bundle' },
  { icon: '🌐', label: 'GitHub Pages' },
  { icon: '📡', label: 'Capgo OTA' },
  { icon: '📱', label: 'App Update' },
]

const MOCK_CLIENTS = [
  { name: 'Spice Garden', color: '#f97316' },
  { name: 'Ocean Bites', color: '#06b6d4' },
  { name: 'Brew & Co.', color: '#8b5cf6' },
  { name: 'The Grill', color: '#ef4444' },
  { name: 'Green Bowl', color: '#22c55e' },
  { name: 'Noodle House', color: '#f59e0b' },
  { name: 'Dosa Palace', color: '#ec4899' },
  { name: 'Stack Burger', color: '#14b8a6' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: 'easeOut' },
  }),
}

export default function WhitelabelApp() {
  return (
    <section id="whitelabel" className="relative py-28 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/[0.05] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-emerald-500/50 text-xs mb-4 tracking-[0.2em] uppercase"
        >
          // 03 &nbsp; Cross-Platform Mobile
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <div className="flex flex-wrap items-start gap-3 mb-4">
            <h2 className="font-display font-bold text-5xl md:text-7xl leading-none bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Whitelabel Food
              <br />
              Ordering App
            </h2>
          </div>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            One codebase. 30+ restaurant brands. Each client gets a fully branded Android
            and iOS app — built, versioned, and deployed automatically, without touching
            the core product.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-4 mb-10"
        >
          {[
            { value: '30+', label: 'Restaurant Clients' },
            { value: '14', label: 'UI Templates' },
            { value: '1', label: 'Codebase' },
            { value: '~0', label: 'Onboarding Code' },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 px-5 py-3 rounded-xl card-glass"
            >
              <span className="text-2xl font-display font-bold text-emerald-400">{s.value}</span>
              <span className="text-xs text-slate-500">{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-16"
        >
          {['Ionic React', 'Capacitor', 'TypeScript', 'Android', 'GitHub Actions', 'Capgo OTA', 'Firebase', 'Shell Scripting'].map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 text-xs font-mono rounded-full border border-emerald-500/20 text-emerald-400/70 bg-emerald-500/[0.04] hover:border-emerald-500/40 transition-colors"
            >
              {t}
            </span>
          ))}
        </motion.div>

        {/* ── Two-column: Features + Visuals ── */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start mb-16">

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
                  borderColor: 'rgba(16,185,129,0.35)',
                  boxShadow: '0 0 24px rgba(16,185,129,0.07)',
                  y: -2,
                }}
                className="p-5 rounded-2xl card-glass cursor-default transition-all duration-300 group"
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-200">
                  {f.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Right column: Client grid + Config snippet */}
          <div className="space-y-6 lg:sticky lg:top-24">

            {/* Multi-tenant client grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl card-glass p-6"
            >
              <p className="text-xs font-mono text-slate-500 mb-4 tracking-widest uppercase">
                // 30+ clients, one codebase
              </p>
              <div className="grid grid-cols-4 gap-2">
                {MOCK_CLIENTS.map((c) => (
                  <motion.div
                    key={c.name}
                    whileHover={{ scale: 1.06, y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl overflow-hidden cursor-default"
                    style={{ background: `${c.color}18`, border: `1px solid ${c.color}30` }}
                  >
                    <div
                      className="w-full h-1.5 rounded-t-xl"
                      style={{ background: c.color }}
                    />
                    <div className="p-2">
                      <div
                        className="w-7 h-7 rounded-lg mb-1.5 flex items-center justify-center text-sm font-bold"
                        style={{ background: `${c.color}25`, color: c.color }}
                      >
                        {c.name[0]}
                      </div>
                      <p className="text-[10px] text-slate-400 leading-tight font-medium">{c.name}</p>
                    </div>
                  </motion.div>
                ))}
                {/* +22 more */}
                <div className="rounded-xl card-glass flex items-center justify-center col-span-4 h-10 mt-1">
                  <span className="text-xs text-slate-500 font-mono">+ 22 more restaurants</span>
                </div>
              </div>
            </motion.div>

            {/* Config snippet */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-2xl overflow-hidden border border-white/[0.07]"
            >
              {/* Code editor chrome */}
              <div className="bg-[#0d0d1a] px-4 py-3 flex items-center gap-2 border-b border-white/[0.06]">
                {['#ff5f57', '#ffbd2e', '#28c840'].map((c) => (
                  <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
                ))}
                <span className="ml-3 text-xs font-mono text-slate-500">restaurant-configs/spice-garden/config.json</span>
              </div>
              <pre className="bg-[#08080f] p-5 text-[11px] font-mono leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-slate-600">{'{'}</span>{'\n'}
                  {'  '}<span className="text-violet-400">&quot;appId&quot;</span><span className="text-slate-400">: </span><span className="text-emerald-400">&quot;com.spicegarden.app&quot;</span><span className="text-slate-600">,</span>{'\n'}
                  {'  '}<span className="text-violet-400">&quot;displayName&quot;</span><span className="text-slate-400">: </span><span className="text-emerald-400">&quot;Spice Garden&quot;</span><span className="text-slate-600">,</span>{'\n'}
                  {'  '}<span className="text-violet-400">&quot;template&quot;</span><span className="text-slate-400">: </span><span className="text-amber-400">&quot;classic-grid&quot;</span><span className="text-slate-600">,</span>{'\n'}
                  {'  '}<span className="text-violet-400">&quot;primaryColor&quot;</span><span className="text-slate-400">: </span><span className="text-emerald-400">&quot;#f97316&quot;</span><span className="text-slate-600">,</span>{'\n'}
                  {'  '}<span className="text-violet-400">&quot;firebase&quot;</span><span className="text-slate-400">: {'{'}</span>{'\n'}
                  {'    '}<span className="text-violet-400">&quot;projectId&quot;</span><span className="text-slate-400">: </span><span className="text-emerald-400">&quot;spicegarden-prod&quot;</span>{'\n'}
                  {'  '}<span className="text-slate-600">{'}'}</span>{'\n'}
                  <span className="text-slate-600">{'}'}</span>
                </code>
              </pre>
            </motion.div>
          </div>
        </div>

        {/* ── CI/CD Pipeline ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-emerald-500/[0.14] bg-emerald-500/[0.03] p-7 md:p-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <span className="text-2xl">🔄</span>
            <h3 className="text-lg font-display font-semibold text-white">
              Fully automated deploy pipeline
            </h3>
            <span className="ml-auto px-3 py-1 text-[11px] font-mono rounded-full border border-emerald-500/20 text-emerald-400/70">
              zero manual steps
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PIPELINE.map((step, i) => (
              <span key={step.label} className="contents">
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-sm text-slate-300">
                  <span>{step.icon}</span>
                  <span className="font-mono text-xs">{step.label}</span>
                </div>
                {i < PIPELINE.length - 1 && (
                  <span className="text-emerald-500/30 text-lg font-mono">→</span>
                )}
              </span>
            ))}
          </div>

          <p className="text-slate-500 text-sm leading-relaxed mt-5">
            Every push triggers the full pipeline — web bundle build, version bump, GitHub Pages deploy,
            and a Capgo OTA push. Users get the update silently in the background. If the new build
            causes crashes, Capgo automatically rolls back to the previous stable version.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
