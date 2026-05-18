import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { Mail, MapPinned, Phone, Send } from "lucide-react";

function ContactSection({ contact, contactFormFields }) {
  return (
    <AnimatedSection id="contact" className="section-gap pt-0">
      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-panel rounded-[2rem] p-7 sm:p-8">
            <SectionHeading
              label={contact.label}
              title={contact.title}
              description={contact.description}
            />

            <div className="mt-8 grid gap-4">
              <div className="rounded-[1.4rem] border border-white/70 bg-white/70 p-5 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-950">{contact.phone}</p>
                    <p className="mt-1 text-sm text-slate-600">{contact.alternatePhone}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-white/70 bg-white/70 p-5 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-950">{contact.email}</p>
                    <p className="mt-1 text-sm text-slate-600">Reach the clinic directly for appointments, follow-up, and care questions.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-white/70 bg-white/70 p-5 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                    <MapPinned size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-950">{contact.address}</p>
                    <a
                      href={contact.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800"
                    >
                      Open map reference
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {contact.quickActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.href.startsWith("http") ? "_blank" : undefined}
                  rel={action.href.startsWith("http") ? "noreferrer" : undefined}
                  className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-700"
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="glass-panel rounded-[2rem] p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
                Appointment request
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {contactFormFields.map((field) =>
                  field.type === "textarea" ? (
                    <label key={field.name} className="sm:col-span-2">
                      <span className="mb-2 block text-sm font-medium text-slate-700">{field.label}</span>
                      <textarea
                        rows="5"
                        placeholder={field.placeholder}
                        className="w-full rounded-[1.25rem] border border-white/70 bg-white/75 px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-4 focus:ring-brand-100"
                      />
                    </label>
                  ) : (
                    <label key={field.name} className={field.name === "concern" ? "sm:col-span-2" : ""}>
                      <span className="mb-2 block text-sm font-medium text-slate-700">{field.label}</span>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        className="w-full rounded-[1.25rem] border border-white/70 bg-white/75 px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-4 focus:ring-brand-100"
                      />
                    </label>
                  )
                )}
              </div>
              <button
                type="button"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Request a callback
                <Send size={16} />
              </button>
            </div>

            <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-100 bg-[linear-gradient(180deg,_rgba(18,70,214,0.09),_rgba(255,255,255,0.85))] p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(18,70,214,0.12),transparent_30%),radial-gradient(circle_at_85%_80%,rgba(90,144,255,0.16),transparent_24%)]" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
                    Map placeholder
                  </p>
                  <h3 className="font-display mt-3 text-2xl font-semibold text-ink-950">
                    Visit the clinic in Naktala.
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                    The location module can make directions, local familiarity, and service access feel straightforward for pet parents across South Kolkata.
                  </p>
                  <div className="mt-6 rounded-[1.5rem] border border-white/75 bg-white/80 p-5 shadow-sm">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl bg-brand-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Area</p>
                        <p className="mt-2 font-display text-xl font-semibold text-ink-950">Naktala</p>
                      </div>
                      <div className="rounded-2xl bg-brand-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">City</p>
                        <p className="mt-2 font-display text-xl font-semibold text-ink-950">Kolkata</p>
                      </div>
                      <div className="rounded-2xl bg-brand-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Pin</p>
                        <p className="mt-2 font-display text-xl font-semibold text-ink-950">700092</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default ContactSection;
