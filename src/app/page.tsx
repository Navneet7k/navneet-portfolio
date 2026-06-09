import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import KeralaWeekends from '@/components/KeralaWeekends'
import SwiftSignage from '@/components/SwiftSignage'
import WhitelabelApp from '@/components/WhitelabelApp'
import MoreProjects from '@/components/MoreProjects'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="bg-dark min-h-screen">
      <Navbar />
      <Hero />
      <div className="section-divider mx-6" />
      <KeralaWeekends />
      <div className="section-divider mx-6" />
      <SwiftSignage />
      <div className="section-divider mx-6" />
      <WhitelabelApp />
      <div className="section-divider mx-6" />
      <MoreProjects />
      <div className="section-divider mx-6" />
      <Contact />
      <footer className="border-t border-white/5 py-8 text-center text-slate-600 text-xs font-mono tracking-widest">
        © 2026 Navneet Krishna &nbsp;·&nbsp; Built with Next.js &nbsp;·&nbsp; Deployed on Railway
      </footer>
    </main>
  )
}
