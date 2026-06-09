'use client'
import { motion } from 'framer-motion'

/* ══════════════════════════════════════════════
   AgroDoc Illustration — leaf scan + diagnosis
   ══════════════════════════════════════════════ */
function AgroDocIllustration() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 py-2">
      {/* Phone scanning leaf */}
      <div
        className="relative flex-shrink-0"
        style={{
          width: 90,
          height: 152,
          background: 'linear-gradient(160deg, #111a11 0%, #0a100a 100%)',
          borderRadius: 18,
          border: '2px solid rgba(34,197,94,0.2)',
          boxShadow: '0 0 30px rgba(34,197,94,0.07)',
          overflow: 'hidden',
        }}
      >
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full" style={{ width: 28, height: 6, background: '#0a0a0a' }} />
        {/* Screen */}
        <div className="absolute inset-x-1.5 top-6 bottom-2 rounded-xl overflow-hidden flex items-center justify-center" style={{ background: '#091409' }}>
          {/* Leaf image simulation */}
          <div className="absolute inset-0 flex items-center justify-center text-[52px] opacity-40 select-none">🌿</div>
          {/* Scan line */}
          <div
            className="absolute inset-x-0 h-px animate-scan"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(34,197,94,0.7), transparent)', top: '50%' }}
          />
          {/* Detection bounding box */}
          <div
            className="absolute rounded"
            style={{ top: '22%', left: '15%', width: '65%', height: '52%', border: '1.5px solid rgba(239,68,68,0.65)' }}
          >
            <div
              className="absolute -top-4 left-0 right-0 flex justify-center"
            >
              <span
                className="text-[7px] font-mono text-white px-1.5 py-0.5 rounded-sm"
                style={{ background: 'rgba(239,68,68,0.85)' }}
              >
                Late Blight
              </span>
            </div>
            {/* Corner accents */}
            {[
              { top: -1, left: -1, borderTop: '2px solid #22c55e', borderLeft: '2px solid #22c55e', borderRadius: '2px 0 0 0' },
              { top: -1, right: -1, borderTop: '2px solid #22c55e', borderRight: '2px solid #22c55e', borderRadius: '0 2px 0 0' },
              { bottom: -1, left: -1, borderBottom: '2px solid #22c55e', borderLeft: '2px solid #22c55e', borderRadius: '0 0 0 2px' },
              { bottom: -1, right: -1, borderBottom: '2px solid #22c55e', borderRight: '2px solid #22c55e', borderRadius: '0 0 2px 0' },
            ].map((s, i) => (
              <div key={i} className="absolute" style={{ width: 7, height: 7, ...s }} />
            ))}
          </div>
          {/* Confidence bar */}
          <div className="absolute bottom-2 left-2 right-2">
            <div className="flex justify-between text-[6px] font-mono text-green-400/60 mb-0.5">
              <span>ML Confidence</span><span>94%</span>
            </div>
            <div className="h-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.15)' }}>
              <div className="h-full rounded-full" style={{ width: '94%', background: 'rgba(34,197,94,0.8)' }} />
            </div>
          </div>
        </div>
        {/* Home bar */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full" style={{ width: 28, height: 3, background: 'rgba(34,197,94,0.25)' }} />
      </div>

      {/* Diagnosis results */}
      <div className="flex flex-col gap-2 min-w-[160px] max-w-[200px]">
        {/* Diagnosis card */}
        <div
          className="rounded-xl p-3"
          style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)' }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] font-mono text-green-400 tracking-widest">DIAGNOSIS</span>
            <span
              className="text-[8px] font-mono px-1.5 py-0.5 rounded"
              style={{ background: 'rgba(34,197,94,0.15)', color: '#86efac' }}
            >
              94% match
            </span>
          </div>
          <div className="text-xs font-semibold text-white">Late Blight</div>
          <div className="text-[9px] text-slate-500 italic">Phytophthora infestans</div>
        </div>

        {/* Treatment plan */}
        <div
          className="rounded-xl p-3"
          style={{ background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.10)' }}
        >
          <div className="text-[9px] font-mono text-green-400 tracking-widest mb-2">TREATMENT PLAN</div>
          {['Apply copper fungicide', 'Remove infected leaves', 'Improve air circulation'].map((s) => (
            <div key={s} className="flex items-start gap-1.5 mb-1">
              <span className="text-green-400 text-[9px] mt-px flex-shrink-0">✓</span>
              <span className="text-[9px] text-slate-400 leading-tight">{s}</span>
            </div>
          ))}
        </div>

        {/* Crowdsource tag */}
        <div
          className="rounded-xl px-3 py-2 flex items-center gap-2"
          style={{ background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.10)' }}
        >
          <span className="text-[10px]">👥</span>
          <div>
            <div className="text-[9px] text-green-400 font-mono">Crowdsourced Data</div>
            <div className="text-[8px] text-slate-500">Location + climate matched</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════
   Other project illustrations
   ══════════════════════════════ */

function ReceiptIllustration() {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <div
        className="rounded-lg overflow-hidden"
        style={{
          background: '#fff',
          width: 108,
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          fontFamily: 'monospace',
        }}
      >
        <div className="px-3 pt-3 pb-1">
          <div className="text-center text-[9px] font-bold text-gray-700 mb-1.5">KITCHEN ORDER</div>
          <div className="text-center text-[8px] text-gray-400 mb-2">#1042 · Table 4</div>
          <div className="border-t border-dashed border-gray-300 mb-2" />
          {[
            ['Chicken Biryani', '₹280'],
            ['Butter Naan ×2', '₹80'],
            ['Mango Lassi', '₹60'],
          ].map(([item, price]) => (
            <div key={item} className="flex justify-between text-[8px] text-gray-600 mb-1">
              <span>{item}</span><span className="font-medium">{price}</span>
            </div>
          ))}
          <div className="border-t border-dashed border-gray-300 my-1.5" />
          <div className="flex justify-between text-[9px] font-bold text-gray-800 mb-3">
            <span>TOTAL</span><span>₹420</span>
          </div>
          <div className="flex justify-center gap-0.5 pb-2">
            {Array.from({ length: 22 }).map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-gray-200" />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <div className="text-orange-400 text-lg">🖨️</div>
        {[16, 11, 6].map((w, i) => (
          <div
            key={i}
            className="rounded-full"
            style={{ width: w, height: w, border: `1.5px solid rgba(251,146,60,${0.8 - i * 0.22})` }}
          />
        ))}
        <div className="text-[9px] font-mono text-orange-400/60">BT</div>
      </div>
    </div>
  )
}

function TouchnetIllustration() {
  return (
    <div className="flex items-center justify-center gap-5 py-2">
      <div className="relative flex items-center justify-center">
        {[52, 38, 24].map((size, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-blue-400/30"
            style={{ width: size, height: size }}
          />
        ))}
        <div className="relative z-10 w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-base">
          📱
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {[
          { icon: '🔑', label: 'Dorm Access', color: '#3b82f6' },
          { icon: '💳', label: 'Payments', color: '#60a5fa' },
          { icon: '📚', label: 'Library', color: '#93c5fd' },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[10px] font-medium"
            style={{ background: `${item.color}15`, border: `1px solid ${item.color}30`, color: item.color }}
          >
            <span className="text-xs">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  )
}

function JomboneIllustration() {
  return (
    <div className="flex items-center justify-center py-2">
      <div
        className="rounded-xl overflow-hidden"
        style={{ width: 160, background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div className="relative bg-gray-900 h-20 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 to-transparent" />
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(236,72,153,0.2)', border: '1.5px solid rgba(236,72,153,0.5)' }}
          >
            <span className="text-pink-400 text-sm ml-0.5">▶</span>
          </div>
          <span className="absolute top-2 right-2 text-[8px] font-mono px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-400 border border-pink-500/30">HD</span>
        </div>
        <div className="px-3 py-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] font-mono text-gray-400">0:42</span>
            <div className="flex gap-1">
              {['360p', '720p', '1080p'].map((q) => (
                <span
                  key={q}
                  className="text-[7px] font-mono px-1 py-0.5 rounded"
                  style={q === '720p' ? { background: 'rgba(236,72,153,0.2)', color: '#ec4899' } : { color: 'rgba(255,255,255,0.2)' }}
                >
                  {q}
                </span>
              ))}
            </div>
            <span className="text-[9px] font-mono text-gray-400">2:15</span>
          </div>
          <div className="h-1 bg-white/10 rounded-full">
            <div className="h-full w-[35%] bg-pink-500 rounded-full relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LocalHeroesIllustration() {
  const pins = [
    { x: 30, y: 25, type: 'shop' },
    { x: 65, y: 45, type: 'shop' },
    { x: 48, y: 65, type: 'user' },
    { x: 82, y: 28, type: 'shop' },
  ]
  return (
    <div className="flex items-center justify-center py-2">
      <div
        className="rounded-xl overflow-hidden relative"
        style={{ width: 168, height: 100, background: '#1a2e1a', border: '1px solid rgba(34,197,94,0.15)' }}
      >
        {[25, 50, 75].map((pos) => (
          <div key={`h${pos}`} className="absolute left-0 right-0" style={{ top: `${pos}%`, height: 1, background: 'rgba(34,197,94,0.08)' }} />
        ))}
        {[25, 50, 75].map((pos) => (
          <div key={`v${pos}`} className="absolute top-0 bottom-0" style={{ left: `${pos}%`, width: 1, background: 'rgba(34,197,94,0.08)' }} />
        ))}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline
            points="48,65 48,45 65,45"
            fill="none"
            stroke="rgba(34,197,94,0.4)"
            strokeWidth="1.5"
            strokeDasharray="3,2"
          />
        </svg>
        {pins.map((p, idx) => (
          <div
            key={idx}
            className="absolute flex flex-col items-center"
            style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%,-50%)' }}
          >
            <div
              className="w-4 h-4 rounded-full flex items-center justify-center text-[8px]"
              style={p.type === 'user'
                ? { background: 'rgba(34,197,94,0.9)', boxShadow: '0 0 8px rgba(34,197,94,0.6)' }
                : { background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(34,197,94,0.4)' }
              }
            >
              {p.type === 'user' ? '📍' : '🏪'}
            </div>
          </div>
        ))}
        <div className="absolute bottom-2 left-2 text-[8px] font-mono text-emerald-400/60">Amsterdam · NL</div>
        <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[8px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">10 trending</div>
      </div>
    </div>
  )
}

function ChillrIllustration() {
  const contacts = [
    { name: 'Arjun M.', initials: 'AM', amount: '+ ₹500', color: '#6366f1', received: true },
    { name: 'Sneha R.', initials: 'SR', amount: '− ₹200', color: '#8b5cf6', received: false },
    { name: 'Rahul K.', initials: 'RK', amount: '+ ₹1,200', color: '#a78bfa', received: true },
  ]
  return (
    <div className="flex items-center justify-center py-2">
      <div
        className="rounded-2xl overflow-hidden"
        style={{ width: 160, background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
      >
        <div className="px-3 py-2 border-b border-gray-100 flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
            <span className="text-white text-[9px] font-bold">C</span>
          </div>
          <span className="text-[10px] font-bold text-gray-700">Chillr</span>
          <span className="ml-auto text-[9px] text-gray-400">₹4,820</span>
        </div>
        {contacts.map((c) => (
          <div key={c.name} className="flex items-center gap-2 px-3 py-2 border-b border-gray-50">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0"
              style={{ background: c.color }}
            >
              {c.initials}
            </div>
            <span className="text-[9px] text-gray-600 flex-1">{c.name}</span>
            <span className="text-[9px] font-bold" style={{ color: c.received ? '#22c55e' : '#ef4444' }}>
              {c.amount}
            </span>
          </div>
        ))}
        <div className="flex gap-1 p-2">
          <div className="flex-1 py-1.5 rounded-lg bg-indigo-500 text-white text-[9px] font-bold text-center">Send</div>
          <div className="flex-1 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-[9px] font-bold text-center">Request</div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════
   Project data
   ══════════════ */
const PROJECTS = [
  {
    id: 'kitchen',
    color: '#f97316',
    icon: '🍽️',
    title: 'Restaurant Kitchen App',
    company: 'Current Project',
    flag: null,
    tagline: 'Restaurant order management with Bluetooth thermal printing',
    description:
      'Android app for restaurants to accept and manage real-time orders. Integrated multiple types of thermal printers via Bluetooth — pairing, maintaining connections, and printing to several devices simultaneously using coroutines. Includes kiosk-mode device lockdown via Android Device Management.',
    tech: ['Kotlin', 'Java', 'Hilt', 'Koin', 'Dagger2', 'Coroutines', 'Bluetooth', 'Kiosk Mode'],
    Illustration: ReceiptIllustration,
  },
  {
    id: 'touchnet',
    color: '#3b82f6',
    icon: '🎓',
    title: 'Touchnet One',
    company: 'RCG / Inforizon · USA',
    flag: '🇺🇸',
    tagline: 'All-in-one campus app powered by NFC and Bluetooth Beacons',
    description:
      "Campus super-app connecting students with their university's infrastructure — dorm room access via Bluetooth Beacons, contactless store payments via NFC, library entry, and more. All hardware integrations handled natively in Android.",
    tech: ['Kotlin', 'Koin', 'MVVM', 'NFC', 'Bluetooth Beacons', 'Jetpack'],
    Illustration: TouchnetIllustration,
  },
  {
    id: 'jombone',
    color: '#ec4899',
    icon: '🎬',
    title: 'Jombone',
    company: 'Perfomatix · Canada',
    flag: '🇨🇦',
    tagline: 'Video résumé platform with adaptive bitrate streaming',
    description:
      "Job-seeking platform where candidates record and share video-based résumés. Built the HLS video player integration with adaptive bitrate streaming (ABR) — the video quality adjusts automatically based on the user's connection, ensuring smooth playback at all network conditions.",
    tech: ['Kotlin', 'Koin', 'MVVM', 'ExoPlayer', 'HLS', 'ABR Streaming'],
    Illustration: JomboneIllustration,
  },
  {
    id: 'localheroes',
    color: '#22c55e',
    icon: '🛍️',
    title: 'Local Heroes',
    company: 'Perfomatix · Amsterdam, NL',
    flag: '🇳🇱',
    tagline: 'Hyperlocal e-commerce for local entrepreneurs',
    description:
      'E-commerce app helping users discover and order from local independent businesses in Amsterdam — offering both pickup and delivery. Focused on surfacing nearby businesses with a clean, map-aware browsing experience.',
    tech: ['Kotlin', 'Koin', 'MVVM', 'Google Maps', 'GraphQL'],
    Illustration: LocalHeroesIllustration,
  },
  {
    id: 'chillr',
    color: '#6366f1',
    icon: '💸',
    title: 'Chillr',
    company: 'Backwater Technologies · Later acquired by Truecaller',
    flag: null,
    tagline: '"WhatsApp for money" — send and receive money via contacts',
    description:
      'Peer-to-peer payment app that made sending money as easy as messaging a contact. Worked on UPI and IMPS integrations, multilingual support, deep linking, Lottie animations, and payment revamps. The app was later acquired by Truecaller and became a part of their payment product.',
    tech: ['Java', 'Dagger2', 'UPI', 'IMPS', 'Lottie', 'Firebase FCM', 'Amplitude'],
    Illustration: ChillrIllustration,
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
}

export default function MoreProjects() {
  return (
    <section id="more-projects" className="relative py-28 overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-slate-500/[0.03] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-slate-500/60 text-xs mb-4 tracking-[0.2em] uppercase"
        >
          // 04 &nbsp; Recognition & More Work
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight mb-4">
            More Work
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            A selection of professional projects across Android, cross-platform mobile,
            and client work — plus a Google-recognised indie app built from scratch.
          </p>
        </motion.div>

        {/* ══════════════════════════════════════════════════
            AgroDoc — Google Winner featured card
            ══════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative rounded-2xl overflow-hidden mb-14"
          style={{
            background: 'linear-gradient(135deg, rgba(34,197,94,0.06) 0%, rgba(16,185,129,0.03) 60%, rgba(7,7,15,0) 100%)',
            border: '1px solid rgba(34,197,94,0.2)',
            boxShadow: '0 0 60px rgba(34,197,94,0.06)',
          }}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(34,197,94,0.6) 30%, rgba(34,197,94,0.6) 70%, transparent 100%)' }}
          />

          <div className="p-7 md:p-10">
            {/* Award badges row */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {/* Google Winner badge */}
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, rgba(251,191,36,0.12), rgba(251,191,36,0.06))',
                  border: '1px solid rgba(251,191,36,0.35)',
                }}
              >
                <span className="text-base">🏆</span>
                <span className="text-xs font-semibold text-amber-300 tracking-wide">Google Android Developer Challenge Winner</span>
              </div>
              {/* Top 10 badge */}
              <div
                className="px-3 py-1.5 rounded-full text-xs font-mono"
                style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', color: '#86efac' }}
              >
                Top 10 Globally · 3 Indian Winners
              </div>
            </div>

            {/* Two-column layout */}
            <div className="grid lg:grid-cols-2 gap-10 items-center">

              {/* Left: text content */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-display font-bold text-3xl md:text-4xl text-white">AgroDoc</h3>
                  <span
                    className="self-start mt-1.5 px-2.5 py-1 text-[10px] font-mono rounded-full"
                    style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', color: '#86efac' }}
                  >
                    Indie · Personal Project
                  </span>
                </div>

                <p className="text-base text-slate-300 mb-2 font-medium leading-snug">
                  Crowdsourced plant disease diagnosis — ML on-device, tailored by location and climate
                </p>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  AgroDoc lets farmers photograph infected leaves and get an instant diagnosis powered by
                  TensorFlow Lite running entirely on-device — no internet required for the scan. Results
                  are cross-referenced with crowdsourced data from farmers in the same geographical region
                  and climate, producing treatment plans that are specific to local conditions rather than
                  generic advice.
                </p>

                {/* Feature bullets */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { icon: '🔬', title: 'On-Device ML', desc: 'TensorFlow Lite — works fully offline' },
                    { icon: '📸', title: 'Leaf Scan', desc: 'Camera-based disease detection' },
                    { icon: '👥', title: 'Crowdsourcing', desc: 'Community-powered treatment data' },
                    { icon: '🌍', title: 'Geo-Specific', desc: 'Location + climate-matched plans' },
                  ].map((f) => (
                    <div
                      key={f.title}
                      className="flex items-start gap-3 p-3 rounded-xl"
                      style={{ background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.10)' }}
                    >
                      <span className="text-lg flex-shrink-0">{f.icon}</span>
                      <div>
                        <div className="text-xs font-semibold text-white mb-0.5">{f.title}</div>
                        <div className="text-[11px] text-slate-500">{f.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['TensorFlow Lite', 'Kotlin', 'Camera API', 'ML Kit', 'Firebase', 'Crowdsourcing'].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[10px] font-mono rounded-full"
                      style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', color: 'rgba(134,239,172,0.8)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Press mentions */}
                <div>
                  <p className="text-[10px] font-mono text-slate-600 tracking-widest uppercase mb-2">As seen in</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: 'Android Blog', url: 'https://android-developers.googleblog.com/2020/06/dev-challenge-winners.html' },
                      { name: 'Android Developers', url: 'https://developer.android.com/helpful-innovation#agrodoc-section' },
                      { name: 'The Hindu', url: 'https://www.thehindu.com/sci-tech/technology/10-winners-of-android-developer-challenge/article31899384.ece' },
                      { name: 'Tribune India', url: 'https://www.tribuneindia.com/news/schools/3-indians-among-10-winners-of-google-android-developer-challenge-103172' },
                      { name: 'India Times', url: 'https://www.indiatimes.com/technology/news/google-android-developer-challenge-indian-win-516447.html' },
                    ].map((p) => (
                      <a
                        key={p.name}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: 'rgba(255,255,255,0.5)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(34,197,94,0.08)'
                          e.currentTarget.style.borderColor = 'rgba(34,197,94,0.25)'
                          e.currentTarget.style.color = '#86efac'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                          e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
                        }}
                      >
                        ↗ {p.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: illustration */}
              <div className="flex justify-center">
                <div
                  className="rounded-2xl p-6 w-full max-w-sm"
                  style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(34,197,94,0.1)' }}
                >
                  <AgroDocIllustration />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ══════════════════════════════
            5 shorter project cards
            ══════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 mb-10"
        >
          {['Android', 'Kotlin', 'Java', 'NFC', 'Bluetooth', 'ExoPlayer', 'Fintech', 'E-commerce'].map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 text-xs font-mono rounded-full border border-white/[0.07] text-slate-500 hover:text-slate-300 transition-colors"
            >
              {t}
            </span>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -4, borderColor: `${p.color}40` }}
              className="rounded-2xl card-glass overflow-hidden flex flex-col transition-all duration-300 group"
            >
              {/* Top accent bar */}
              <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />

              {/* Illustration area */}
              <div
                className="relative overflow-hidden"
                style={{ background: `${p.color}06`, borderBottom: `1px solid ${p.color}12`, minHeight: 120 }}
              >
                <p.Illustration />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-base font-display font-semibold text-white">
                    {p.title}
                  </h3>
                  {p.flag && <span className="text-base flex-shrink-0 mt-0.5">{p.flag}</span>}
                </div>
                <p className="text-[11px] font-mono mb-2" style={{ color: `${p.color}99` }}>
                  {p.company}
                </p>
                <p className="text-xs font-medium text-slate-300 mb-3 leading-snug">
                  {p.tagline}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 flex-1">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 text-[10px] font-mono rounded-md"
                      style={{
                        background: `${p.color}10`,
                        border: `1px solid ${p.color}25`,
                        color: `${p.color}cc`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
