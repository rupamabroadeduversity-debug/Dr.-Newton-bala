import { motion } from "framer-motion";
import { ArrowRight, MapPinned, ShieldCheck } from "lucide-react";

function Hero({ hero, credibilityPills }) {
  return (
    <section id="top" className="section-shell relative pt-10 sm:pt-16 lg:pt-24">
      <div className="grid-sheen glass-panel relative overflow-hidden rounded-[2rem] border border-white/75 px-6 py-10 sm:px-8 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:px-12 lg:py-16">
        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex rounded-full border border-brand-200/70 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.26em] text-brand-700 shadow-sm">
            {hero.eyebrow}
          </span>
          <h1 className="font-display text-balance mt-6 text-4xl font-semibold tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
            {hero.headlineTop}{" "}
            <span className="bg-[linear-gradient(135deg,#1246d6_0%,#5a90ff_100%)] bg-clip-text text-transparent">
              {hero.highlight}
            </span>
            {" "}{hero.headlineBottom}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-500/25 transition hover:bg-brand-700"
            >
              {hero.primaryCta.label}
              <ArrowRight size={18} />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/75 bg-white/70 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-white"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {credibilityPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-4 py-2 text-sm text-slate-700 shadow-sm"
              >
                <ShieldCheck size={16} className="text-brand-600" />
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-10 lg:mt-0">
          <div className="relative mx-auto max-w-xl">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel rounded-[2rem] border border-white/80 p-5"
            >
              <div className="rounded-[1.75rem] bg-[linear-gradient(145deg,_rgba(18,70,214,0.97),_rgba(90,144,255,0.88))] p-6 text-white shadow-2xl shadow-brand-500/20">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-blue-100">
                      Care that feels clearer
                    </p>
                    <h2 className="font-display mt-3 text-2xl font-semibold">
                      Built for reassurance, speed, and trust.
                    </h2>
                  </div>
                  <div className="rounded-2xl bg-white/12 p-3">
                    <MapPinned size={28} />
                  </div>
                </div>

                <div className="mt-8 grid gap-3">
                  {hero.floatingCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
                    >
                      <p className="text-sm font-semibold text-white">{card.title}</p>
                      <p className="mt-1 text-sm leading-6 text-blue-50/90">{card.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel absolute -bottom-6 -left-4 hidden max-w-[230px] rounded-3xl p-4 shadow-2xl sm:block"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
                Local confidence
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-ink-950">
                South Kolkata relevance
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Naktala and Regent Estate are treated as local trust anchors, not footer afterthoughts.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
