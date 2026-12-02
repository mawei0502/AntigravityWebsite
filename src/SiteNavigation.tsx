import { useEffect, useRef, useState, type MouseEvent } from 'react'

const links = [
  { href: '#home', label: '首页' },
  { href: '#projects', label: '项目' },
  { href: '#contact', label: '联系我' },
]

export function SiteNavigation() {
  const [isScrolling, setIsScrolling] = useState(false)
  const cancelScrollFeedback = useRef<(() => void) | null>(null)

  useEffect(() => () => cancelScrollFeedback.current?.(), [])

  function showScrollFeedback(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const target = document.getElementById(event.currentTarget.hash.slice(1))
    if (!target) return

    cancelScrollFeedback.current?.()

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scrollMargin = parseFloat(getComputedStyle(target).scrollMarginTop)
    if (reducedMotion.matches || Math.abs(target.getBoundingClientRect().top - scrollMargin) <= 1) {
      setIsScrolling(false)
      return
    }

    let settleTimer = window.setTimeout(finish, 900)

    function waitForScrollToSettle() {
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(finish, 120)
    }

    function cancel() {
      window.clearTimeout(settleTimer)
      window.removeEventListener('scroll', waitForScrollToSettle)
      reducedMotion.removeEventListener('change', finish)
      cancelScrollFeedback.current = null
    }

    function finish() {
      cancel()
      setIsScrolling(false)
    }

    window.addEventListener('scroll', waitForScrollToSettle, { passive: true })
    reducedMotion.addEventListener('change', finish)
    cancelScrollFeedback.current = cancel
    setIsScrolling(true)
  }

  return (
    <header
      data-scrolling={isScrolling ? 'true' : undefined}
      className="fixed inset-x-0 top-0 z-10 h-[var(--site-navigation-height)] border-b border-slate-200/70 bg-white/75 backdrop-blur-xs motion-safe:transition-[background-color,backdrop-filter] motion-safe:duration-200 motion-safe:data-[scrolling=true]:bg-white/55 motion-safe:data-[scrolling=true]:backdrop-blur-xl dark:border-white/10 dark:bg-[#111a20]/80 dark:motion-safe:data-[scrolling=true]:bg-[#111a20]/60"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <span className="shrink-0 text-lg font-semibold tracking-wide">马苇</span>
        <nav aria-label="主导航" className="flex shrink-0 items-center gap-4 text-sm font-medium sm:gap-8">
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={showScrollFeedback} className="rounded-sm py-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:hover:text-sky-300">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
