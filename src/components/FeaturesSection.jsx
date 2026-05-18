import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { iconMap } from "./iconMap";

function FeaturesSection({ features }) {
  return (
    <AnimatedSection id="why-choose-us" className="section-gap pt-0">
      <div className="section-shell">
        <SectionHeading
          label="Why VetPulse"
          title="Why pet parents should feel confident choosing VetPulse."
          description="The experience is shaped around calm communication, practical access, and the doctor-led confidence families look for in a veterinary partner."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon];

            return (
              <article
                key={feature.title}
                className={`glass-panel group relative overflow-hidden rounded-[1.9rem] p-6 ${feature.accent}`}
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#1246d6,_#5a90ff)]" />
                <div className="absolute -right-5 top-0 h-28 w-28 rounded-full bg-brand-200/40 blur-3xl transition duration-300 group-hover:bg-brand-300/50" />
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-sm">
                    {Icon ? <Icon size={26} /> : null}
                  </div>
                  <h3 className="font-display mt-6 text-2xl font-semibold text-ink-950">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default FeaturesSection;
