import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import FeaturesSection from "./components/FeaturesSection";
import ProjectsSection from "./components/ProjectsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { siteData } from "./data/siteData";

function App() {
  const [openFaq, setOpenFaq] = useState(siteData.faq[0]?.id ?? null);

  const sectionOrder = useMemo(
    () => [
      { id: "services", component: <ServicesSection services={siteData.services} /> },
      {
        id: "about",
        component: (
          <AboutSection
            about={siteData.about}
            stats={siteData.stats}
            trustIndicators={siteData.trustIndicators}
          />
        ),
      },
      { id: "why-choose-us", component: <FeaturesSection features={siteData.features} /> },
      { id: "care-focus", component: <ProjectsSection projects={siteData.projects} /> },
      {
        id: "reviews",
        component: (
          <TestimonialsSection
            testimonials={siteData.testimonials}
            proofNote={siteData.reviewProofNote}
          />
        ),
      },
      {
        id: "faq",
        component: (
          <FAQSection
            faq={siteData.faq}
            openFaq={openFaq}
            setOpenFaq={setOpenFaq}
          />
        ),
      },
      {
        id: "contact",
        component: (
          <ContactSection
            contact={siteData.contact}
            contactFormFields={siteData.contactFormFields}
          />
        ),
      },
    ],
    [openFaq]
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(38,92,242,0.18),_transparent_35%),linear-gradient(180deg,_#f8fbff_0%,_#eef5ff_45%,_#f8fbff_100%)] text-slate-950">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8rem] top-16 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl" />
        <div className="absolute right-[-4rem] top-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute bottom-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <Navbar brand={siteData.brand} navLinks={siteData.navLinks} />

      <main className="relative">
        <Hero hero={siteData.hero} credibilityPills={siteData.heroCredibilityPills} />
        {sectionOrder.map((section) => (
          <div key={section.id}>{section.component}</div>
        ))}
      </main>

      <Footer footer={siteData.footer} navLinks={siteData.navLinks} />
    </div>
  );
}

export default App;
