import { ArrowUpRight, TrendingDown, Clock, ShieldCheck, FileText } from "lucide-react";

export default function CaseStudies() {
  const caseStudiesList = [
    {
      client: "QuickCart India",
      sector: "Quick Commerce",
      title: "Scaling Hyperlocal 10-Min Delivery Hubs",
      problem: "Hyperlocal delivery hubs were seeing margins destroyed by rapid fuel cost spikes and heavy fleet turnover during peak grocery demand windows.",
      solution: "Deployed 120 custom electric 2W units integrated with local battery-swapping networks and smart geofencing systems to optimize driver distribution.",
      stats: [
        { label: "Cost Reduction", val: "35%", icon: <TrendingDown className="w-4 h-4 text-brand-green" /> },
        { label: "SLA Speedup", val: "+20%", icon: <Clock className="w-4 h-4 text-brand-green" /> },
        { label: "Carbon Deficit", val: "-50%", icon: <ShieldCheck className="w-4 h-4 text-brand-green" /> }
      ]
    },
    {
      client: "GreenFresh Groceries",
      sector: "Online Grocery",
      title: "Optimized Temperature-Controlled Last Mile",
      problem: "Last-mile transit of fresh dairy and cold-chain items faced delivery failures due to poor thermal insulation in traditional cargo vehicles.",
      solution: "Equipped a fleet of 3-wheel electric vehicles with smart insulated cold cargo boxes and live IoT temperature monitoring connected directly to Kadam OS.",
      stats: [
        { label: "SLA Uptime", val: "99.9%", icon: <ShieldCheck className="w-4 h-4 text-brand-green" /> },
        { label: "Spoilage Rate", val: "0%", icon: <TrendingDown className="w-4 h-4 text-brand-green" /> },
        { label: "Ops Savings", val: "₹3.8L/Mo", icon: <TrendingDown className="w-4 h-4 text-brand-green" /> }
      ]
    },
    {
      client: "Apex Cargo Networks",
      sector: "B2B Logistics",
      title: "Bypassing Warehouse Green Zone Restrictions",
      problem: "Noida and Delhi green-zone entry limits on diesel trucks resulted in midnight logistics backlogs and slow warehouse-to-store distribution.",
      solution: "Replaced middle-mile routes with heavy-duty commercial EV cargo vans, allowing unrestricted 24/7 distribution and routing freedom.",
      stats: [
        { label: "Delivery Speed", val: "+30%", icon: <Clock className="w-4 h-4 text-brand-green" /> },
        { label: "Fuel Expenses", val: "-68%", icon: <TrendingDown className="w-4 h-4 text-brand-green" /> },
        { label: "CO₂ Deficit / Wk", val: "2.5t", icon: <ShieldCheck className="w-4 h-4 text-brand-green" /> }
      ]
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/10 text-brand-green uppercase tracking-widest mb-4">
              Proven Results
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-brand-dark leading-tight">
              Enterprise Partners <span className="text-gradient">Succeeding At Scale</span>
            </h2>
            <p className="mt-4 text-slate-500 font-medium text-base">
              Explore how we help leading Indian businesses optimize their delivery economics and reach their sustainability pledges.
            </p>
          </div>
          
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs font-bold text-brand-green hover:text-brand-dark transition uppercase tracking-widest border-b-2 border-brand-green/30 hover:border-brand-dark pb-1 shrink-0"
          >
            <span>View All Case Studies</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudiesList.map((cs, idx) => (
            <div 
              key={idx} 
              className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100/80 hover:border-brand-green/20 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* Sector and Client Header */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold bg-white px-3 py-1 border border-slate-200/80 text-slate-500 rounded-full tracking-wide uppercase">
                    {cs.sector}
                  </span>
                  <span className="text-xs font-display font-extrabold text-brand-dark">
                    {cs.client}
                  </span>
                </div>

                <h3 className="font-display font-black text-xl text-brand-dark leading-snug">
                  {cs.title}
                </h3>

                {/* Problem -> Solution Layout */}
                <div className="space-y-3.5 text-xs text-slate-500">
                  <div>
                    <span className="font-bold text-slate-800 uppercase text-[9px] tracking-wider block mb-1">The Problem:</span>
                    <p className="leading-relaxed font-medium">{cs.problem}</p>
                  </div>
                  <div>
                    <span className="font-bold text-brand-green uppercase text-[9px] tracking-wider block mb-1">The Kadam Solution:</span>
                    <p className="leading-relaxed font-medium text-slate-650">{cs.solution}</p>
                  </div>
                </div>
              </div>

              {/* Stats Highlight Panel */}
              <div className="grid grid-cols-3 gap-2 bg-white/70 border border-slate-100 rounded-2xl p-3.5 mt-8 shrink-0">
                {cs.stats.map((stat, sidx) => (
                  <div key={sidx} className="text-center p-1">
                    <div className="text-[10px] font-bold text-slate-450 uppercase tracking-wide">{stat.label}</div>
                    <div className="text-base font-black font-display text-brand-dark mt-1 flex items-center justify-center gap-0.5">
                      <span>{stat.val}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
