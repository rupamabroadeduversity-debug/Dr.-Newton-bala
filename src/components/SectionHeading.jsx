function SectionHeading({ label, title, description, align = "left" }) {
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="inline-flex rounded-full border border-brand-200/80 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-brand-700 shadow-sm">
        {label}
      </span>
      <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
