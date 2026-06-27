import { 
  ShieldCheck, 
  TrendingUp, 
  Truck, 
  BatteryCharging, 
  Leaf, 
  ArrowRight,
  Gauge,
  UserCheck
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "Fleet Management",
      desc: "Turnkey software and operational management for corporate fleets, ensuring absolute safety and optimization.",
      icon: <TrendingUp className="w-6 h-6" />,
      benefits: [
        "Dynamic route planning & scheduling",
        "Driver compliance & fatigue monitoring",
        "Predictive maintenance diagnostics"
      ],
      ctaText: "Request Demo"
    },
    {
      title: "Last Mile Delivery",
      desc: "Reliable, SLA-driven delivery services for e-commerce, quick-commerce, and groceries with zero tailpipe emissions.",
      icon: <Truck className="w-6 h-6" />,
      benefits: [
        "Guaranteed 99.8% SLA on-time rates",
        "Trained professional delivery pilots",
        "Cold chain delivery capability"
      ],
      ctaText: "Check Locations"
    },
    {
      title: "EV Leasing",
      desc: "Zero upfront capital lease structures on high-efficiency commercial cargo 2W, 3W, and 4W vehicles.",
      icon: <Leaf className="w-6 h-6" />,
      benefits: [
        "Flexible payload configurations",
        "All-inclusive maintenance & support",
        "Upgrade path to newer battery designs"
      ],
      ctaText: "View Fleet Options"
    },
    {
      title: "Charging Solutions",
      desc: "Strategic fast-charging networks and modular battery swapping hubs built to keep vehicles running 24/7.",
      icon: <BatteryCharging className="w-6 h-6" />,
      benefits: [
        "Dedicated DC fast hubs near warehouses",
        "10-minute battery hot-swaps",
        "Grid demand-sensing scheduling"
      ],
      ctaText: "Setup Charging Hub"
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
    <section id="services" className="py-20 lg:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-green/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      {/* Grid Pattern mask overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/20 text-brand-green uppercase tracking-widest mb-4">
            Our Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white leading-tight">
            Integrated Services Built for <span className="text-gradient-electric">Enterprise Logistics</span>
          </h2>
          <p className="mt-4 text-slate-400 font-medium text-lg">
            We provide everything from vehicle procurement and driver placement to high-speed charging infrastructures and analytics.
          </p>
        </div>

        {/* Services Glassmorphism Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {servicesList.map((svc, idx) => (
            <div 
              key={idx}
              className="glass-card-dark p-8 sm:p-10 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/30 hover:shadow-2xl hover:shadow-brand-green/5 group flex flex-col justify-between"
            >
              <div>
                {/* Icon box */}
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-8 text-brand-green group-hover:bg-brand-green group-hover:text-white transition duration-300 shadow-sm shrink-0">
                  <span className="transition duration-300">
                    {svc.icon}
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl text-white mb-4 tracking-tight">
                  {svc.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                  {svc.desc}
                </p>

                {/* Benefits Checklist */}
                <ul className="space-y-3 mb-8">
                  {svc.benefits.map((benefit, bidx) => (
                    <li key={bidx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <ShieldCheck className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="inline-flex items-center justify-center w-full bg-slate-800 hover:bg-brand-green text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl border border-slate-700 hover:border-brand-green transition duration-300 group/btn"
              >
                <span>{svc.ctaText}</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
