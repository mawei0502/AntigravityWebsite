import { researchGroups } from './projects'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      tabIndex={-1}
      className="min-h-[calc(100dvh-var(--site-navigation-height))] scroll-mt-[var(--site-navigation-height)] border-t border-slate-200/70 bg-[#f1f7fa] dark:border-white/10 dark:bg-[#16242c]"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
        <h2 id="projects-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">研究成果</h2>
        <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
          {researchGroups.map(group => (
            <section key={group.name} aria-label={group.name}>
              <h3 className="mb-4 text-lg font-semibold text-sky-900 sm:mb-5 dark:text-sky-200">{group.name}</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {group.projects.map(project => (
                  <article
                    key={project.doi}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 md:only:col-span-2 md:only:grid md:only:grid-cols-2 dark:border-white/10 dark:bg-[#111a20] dark:hover:shadow-black/25"
                  >
                    <figure className="min-w-0 border-b border-slate-200 md:group-only:border-r md:group-only:border-b-0 dark:border-white/10">
                      <div className="aspect-video bg-white p-3 sm:p-4">
                        <img
                          src={`${import.meta.env.BASE_URL}projects/${project.image}`}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="size-full object-contain"
                        />
                      </div>
                      <figcaption className="bg-slate-50 px-5 py-2.5 text-xs text-slate-600 sm:px-6 dark:bg-[#1c2d36] dark:text-slate-300">
                        {project.caption}
                      </figcaption>
                    </figure>
                    <div className="flex flex-1 flex-col items-start p-5 sm:p-6 md:group-only:justify-center md:group-only:p-8">
                      <h4 className="text-xl font-semibold tracking-tight">{project.name}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{project.publication}</p>
                      <p className="mt-3 mb-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{project.insight}</p>
                      <a
                        href={`https://doi.org/${project.doi}`}
                        aria-label={`查看论文 DOI（${project.name}）`}
                        className="mt-auto rounded-sm text-sm font-semibold text-sky-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 md:group-only:mt-0 dark:text-sky-300 dark:focus-visible:outline-sky-300"
                      >
                        查看论文 DOI
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
