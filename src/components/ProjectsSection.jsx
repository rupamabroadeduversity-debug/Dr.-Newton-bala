import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { iconMap } from "./iconMap";

function ProjectsSection({ projects }) {
  return (
    <AnimatedSection id="care-focus" className="section-gap pt-0">
      <div className="section-shell">
        <SectionHeading
          label="Care focus"
          title="Showcase the care categories people actually search for."
          description="The section uses a projects-style card system as requested, but keeps the content rooted in real service focus areas instead of invented case studies."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = iconMap[project.icon];
            const gradient =
              index % 2 === 0
                ? "from-brand-700 via-brand-600 to-brand-400"
                : "from-slate-900 via-slate-800 to-brand-700";

            return (
              <article
                key={project.title}
                className="group relative overflow-hidden rounded-[2rem] bg-slate-950 p-[1px] shadow-2xl shadow-brand-500/10"
              >
                <div className={`rounded-[calc(2rem-1px)] bg-gradient-to-br ${gradient} p-6 sm:p-8`}>
                  <div className="glass-panel min-h-full rounded-[1.6rem] border border-white/15 bg-white/10 p-6 text-white sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-100/80">
                          {project.category}
                        </p>
                        <h3 className="font-display mt-3 text-3xl font-semibold">{project.title}</h3>
                      </div>
                      <div className="rounded-2xl border border-white/20 bg-white/10 p-3">
                        {Icon ? <Icon size={28} /> : null}
                      </div>
                    </div>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-blue-50/90">
                      {project.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default ProjectsSection;
