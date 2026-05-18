import { iconMap } from "./iconMap";

function Footer({ footer, navLinks }) {
  return (
    <footer className="section-shell pb-8 pt-2">
      <div className="glass-panel rounded-[2rem] px-6 py-8 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-display text-2xl font-semibold text-ink-950">Concept note</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">{footer.note}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:min-w-[24rem]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Quick links</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-white/75 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Reference channels</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {footer.channels.map((channel) => {
                  const Icon = iconMap[channel.icon];
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/75 bg-white/75 text-brand-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
                      aria-label={channel.label}
                    >
                      {Icon ? <Icon size={18} /> : null}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/75 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{new Date().getFullYear()} Pantechsoft. Concept-only frontend presentation.</p>
          <div className="flex flex-wrap gap-4">
            {footer.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="transition hover:text-brand-700"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
