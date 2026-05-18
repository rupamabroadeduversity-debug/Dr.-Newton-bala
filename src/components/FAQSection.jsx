import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

function FAQSection({ faq, openFaq, setOpenFaq }) {
  return (
    <AnimatedSection id="faq" className="section-gap pt-0">
      <div className="section-shell">
        <SectionHeading
          label="FAQ"
          title="Questions pet parents often want answered quickly."
          description="The accordion is tuned for fast mobile scanning and clear next-step guidance."
          align="center"
        />

        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {faq.map((item) => {
            const isOpen = openFaq === item.id;

            return (
              <div key={item.id} className="glass-panel overflow-hidden rounded-[1.6rem]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-semibold text-ink-950 sm:text-xl">
                    {item.question}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm leading-7 text-slate-600">{item.answer}</div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default FAQSection;
