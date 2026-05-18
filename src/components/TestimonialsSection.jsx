import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

function TestimonialsSection({ testimonials, proofNote }) {
  return (
    <AnimatedSection id="reviews" className="section-gap pt-0">
      <div className="section-shell">
        <SectionHeading
          label="Public review themes"
          title="Designing around what pet parents already praise."
          description="These cards summarize recurring themes from public feedback so trust lands earlier in the experience."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.title}-${index}`}
              className="glass-panel relative rounded-[1.8rem] p-6"
            >
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">
                {testimonial.source}
              </p>
              <h3 className="font-display mt-4 text-2xl font-semibold text-ink-950">
                {testimonial.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{testimonial.quote}</p>
            </article>
          ))}
        </div>

        <p className="mt-5 text-sm leading-6 text-slate-500">{proofNote}</p>
      </div>
    </AnimatedSection>
  );
}

export default TestimonialsSection;
