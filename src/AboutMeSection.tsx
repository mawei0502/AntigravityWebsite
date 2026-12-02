export function AboutMeSection() {
  return (
    <section aria-labelledby="about-title" className="border-t border-slate-200/70 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
        <h2 id="about-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">关于我</h2>
        <div className="mt-8 grid items-center gap-7 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-14">
          <img
            src={`${import.meta.env.BASE_URL}goku-avatar.webp`}
            alt="《七龙珠》孙悟空头像"
            width={832}
            height={832}
            loading="lazy"
            className="aspect-square w-full max-w-[26rem] rounded-2xl object-contain"
          />
          <div className="space-y-5 text-base leading-loose text-[#364852] sm:text-lg dark:text-[#cbd9dd]">
            <p>我是马苇，一名 AI 算法工程师。我研究河流的径流预报，希望把机器学习对历史数据的学习，与对流域水文过程的理解结合起来。</p>
            <p>博士期间，我研究了渭河流域的日径流和汉江流域的月径流。在这两项工作里，我关注的是同一个问题：面对起伏不定的流量记录，哪些变化有助于判断未来几天或几个月的来水？</p>
            <p>我也参与了渭河流域蓝绿水资源评估，研究气候和土地利用变化怎样影响流域中的水。现在，我的工作还包括可解释径流预报和水文预报智能体开发。</p>
          </div>
        </div>
        <div className="mt-7 border-t border-slate-200/80 pt-5 dark:border-white/10">
          <span className="inline-block rounded-full bg-[#e8f3f2] px-4 py-1.5 text-sm font-medium text-[#245457] dark:bg-[#203b40] dark:text-[#bcdfdf]">云起水</span>
        </div>
      </div>
    </section>
  )
}
