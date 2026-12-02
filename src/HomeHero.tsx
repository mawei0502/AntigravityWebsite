import { useRef } from 'react'
import { ParticleBackground } from './ParticleBackground'

export function HomeHero() {
  const introRef = useRef<HTMLParagraphElement>(null)

  return (
    <section id="home" aria-labelledby="home-title" tabIndex={-1} className="relative grid min-h-dvh place-items-center bg-white text-center font-['PingFang_SC','Microsoft_YaHei',sans-serif] text-[#122028] dark:bg-[#111a20] dark:text-[#f1f6f8]">
      <ParticleBackground introRef={introRef} />
      <div className="relative">
        <h1 id="home-title" className="text-[clamp(44px,8vw,78px)] leading-[1.17] font-semibold tracking-[0.04em]">
          马苇
        </h1>
        <p className="mt-3.5 text-[clamp(17px,2.6vw,24px)] leading-[1.4] text-[#253d48] dark:text-[#d6e3e9]">
          AI 算法工程师
        </p>
        <p ref={introRef} className="mt-5 text-[min(2.97vw,17px)] leading-normal whitespace-nowrap text-[#364852] dark:text-[#bccbd3]">
          基于水文机理与机器学习融合的可解释径流预报及水文预报智能体开发
        </p>
        <a
          href="#projects"
          className="absolute top-full left-1/2 mt-7 inline-flex min-h-11 -translate-x-1/2 items-center justify-center rounded-full bg-sky-800 px-6 text-sm font-semibold whitespace-nowrap text-white hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 motion-safe:transition-colors dark:bg-sky-200 dark:text-slate-950 dark:hover:bg-sky-100 dark:focus-visible:outline-sky-300"
        >
          查看研究成果
        </a>
      </div>
    </section>
  )
}
