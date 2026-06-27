import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import ProblemSolution from "./components/ProblemSolution";
import HowItWorks from "./components/HowItWorks";
import Services from "./components/Services";
import TechPlatform from "./components/TechPlatform";
import ImpactMetrics from "./components/ImpactMetrics";
import Sustainability from "./components/Sustainability";
import CaseStudies from "./components/CaseStudies";
import Testimonials from "./components/Testimonials";
import CareersPreview from "./components/CareersPreview";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900 selection:bg-brand-green selection:text-white antialiased">
      {/* Navigation Header */}
      <Header />

      {/* Main Narrative Sections */}
      <main className="flex-grow">
        <Hero />
        <TrustedBy />
        <ProblemSolution />
        <HowItWorks />
        <Services />
        <TechPlatform />
        <ImpactMetrics />
        <Sustainability />
        <CaseStudies />
        <Testimonials />
        <CareersPreview />
        <ContactForm />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
