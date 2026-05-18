import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { iconMap } from "./iconMap";

function ServicesSection({ services }) {
  return (
    <AnimatedSection id="services" className="section-gap">
      <div className="section-shell">
        <SectionHeading
          label="Services"
          title="A more premium service presentation for the care people already come here for."
          description="Each card is rendered from structured data so the website stays maintainable while still feeling custom-built for this veterinary practice."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <article
                key={service.title}
                className="group glass-panel relative overflow-hidden rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10"
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-brand-200/30 blur-2xl transition duration-300 group-hover:bg-brand-300/40" />
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-500/20">
                    {Icon ? <Icon size={26} /> : null}
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-ink-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
                      >
                        {tag}
                      </span>
                    ))}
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

export default ServicesSection;
