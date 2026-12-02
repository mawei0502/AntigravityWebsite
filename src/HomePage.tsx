import { useEffect } from 'react'
import { AboutMeSection } from './AboutMeSection'
import { HomeHero } from './HomeHero'
import { ProjectsSection } from './ProjectsSection'
import { SiteNavigation } from './SiteNavigation'

const contactEmail = 'mawei0502@outlook.com'

export function HomePage() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return

    const offset = parseFloat(getComputedStyle(target).scrollMarginTop)
    if (Math.abs(target.getBoundingClientRect().top - offset) > 1) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [])

  return (
    <div className="bg-white font-['PingFang_SC','Microsoft_YaHei',sans-serif] text-[#122028] [--site-navigation-height:3.5rem] sm:[--site-navigation-height:4rem] dark:bg-[#111a20] dark:text-[#f1f6f8]">
      <SiteNavigation />
      <main>
        <HomeHero />
        <ProjectsSection />
        <AboutMeSection />
        <section id="contact" aria-labelledby="contact-title" tabIndex={-1} className="min-h-[calc(100dvh-var(--site-navigation-height))] scroll-mt-[var(--site-navigation-height)] border-t border-slate-200/70 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-20">
            <h2 id="contact-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">联系我</h2>
            <address className="mt-5 text-lg text-slate-700 not-italic dark:text-slate-300">
              {contactEmail}
            </address>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-sky-800 px-6 text-sm font-semibold text-white hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 dark:bg-sky-200 dark:text-slate-950 dark:hover:bg-sky-100 dark:focus-visible:outline-sky-300"
            >
              给我发邮件
            </a>
          </div>
        </section>
      </main>
      <footer className="fixed right-4 bottom-4 z-10 rounded-sm bg-white/80 px-2 py-1 text-xs text-slate-600 sm:right-6 sm:bottom-6 dark:bg-[#111a20]/85 dark:text-slate-300">
        @云起水·独家技术支持
      </footer>
    </div>
  )
}
