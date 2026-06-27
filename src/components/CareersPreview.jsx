import { ArrowRight, Briefcase, Sparkles, MapPin } from "lucide-react";

export default function CareersPreview() {
  const activeRoles = [
    {
      title: "Lead Telemetry & Software Engineer",
      dept: "Engineering / IoT Solutions",
      location: "Noida (Hybrid)",
      type: "Full-Time"
    },
    {
      title: "Fleet Operations Manager",
      dept: "Supply Chain & Ops",
      location: "Mumbai",
      type: "Full-Time"
    },
    {
      title: "Charging Grid Network Engineer",
      dept: "Infrastructure",
      location: "Bengaluru",
      type: "Full-Time"
    }
  ];

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="careers" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative lights */}
      <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Hiring Message */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/10 text-brand-green uppercase tracking-widest">
              Join the Mission
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-brand-dark leading-tight">
              Build the Future <span className="text-gradient">of Mobility</span>
            </h2>
            
            <p className="text-slate-500 text-base leading-relaxed font-medium">
              We are expanding across 20+ cities, bringing clean energy transport to the core of commerce. Join an ambitious, fast-growing team of developers, grid designers, and logistical operations experts.
            </p>

            <div className="space-y-4 pt-2 text-sm text-slate-650">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 text-brand-green flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-slate-800">Early Stage Equity & Rapid Promotion paths</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 text-brand-green flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-slate-800">High impact sustainability operations</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="inline-flex items-center gap-2 bg-brand-dark hover:bg-brand-green text-white text-xs font-bold uppercase tracking-wider px-6 py-4 rounded-xl transition duration-300 shadow-md shadow-brand-dark/10 hover:shadow-brand-green/20"
              >
                <span>View All Open Positions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Styled Job Post Mockup */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="w-full bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-200 mb-6 justify-between">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-brand-green" />
                  <span className="font-display font-extrabold text-brand-dark">Featured Openings</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 bg-white px-2.5 py-1 border border-slate-250 rounded-full tracking-wide uppercase shrink-0">
                  3 ACTIVE ROLES
                </span>
              </div>

              {/* Job postings list */}
              <div className="space-y-4">
                {activeRoles.map((role, idx) => (
                  <div 
                    key={idx} 
                    className="p-5 bg-white border border-slate-100 rounded-2xl hover:border-brand-green/30 hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row justify-between sm:items-center gap-4 cursor-pointer group"
                  >
                    <div>
                      <h4 className="font-display font-bold text-sm sm:text-base text-brand-dark group-hover:text-brand-green transition duration-200">
                        {role.title}
                      </h4>
                      <p className="text-xs text-slate-450 mt-1 font-semibold">
                        {role.dept}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-end">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold font-mono">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{role.location}</span>
                      </div>
                      
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md font-mono shrink-0 uppercase">
                        {role.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
