import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

function AboutSection({ about, stats, trustIndicators }) {
  return (
    <AnimatedSection id="about" className="section-gap pt-0">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="glass-panel rounded-[2rem] p-7 sm:p-8">
          <SectionHeading
            label={about.sectionLabel}
            title={about.title}
            description={about.description}
          />

          <ul className="mt-8 space-y-3">
            {about.credentials.map((credential) => (
              <li
                key={credential}
                className="rounded-2xl border border-white/70 bg-white/65 px-4 py-3 text-sm text-slate-700 shadow-sm"
              >
                {credential}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-[1.75rem] p-6">
                <p className="font-display text-4xl font-semibold text-brand-700">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="glass-panel rounded-[1.75rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-700">
              Trust indicators
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {trustIndicators.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default AboutSection;
