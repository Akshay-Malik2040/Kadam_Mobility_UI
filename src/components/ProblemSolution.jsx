import { AlertTriangle, Fuel, Clock, Gauge, Leaf, CheckCircle, Zap, ShieldAlert, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function ProblemSolution() {
  const challenges = [
    {
      title: "Volatile Fuel Costs",
      desc: "Fluctuating diesel and petrol prices destroy last-mile delivery margins.",
      icon: <Fuel className="w-5 h-5 text-red-500" />
    },
    {
      title: "Delivery Inefficiencies",
      desc: "Poor route planning and legacy logistics lead to delayed shipments and missed SLAs.",
      icon: <Clock className="w-5 h-5 text-red-500" />
    },
    {
      title: "Management Complexity",
      desc: "Handling drivers, maintenance schedules, and scaling vehicles is operational chaos.",
      icon: <Gauge className="w-5 h-5 text-red-500" />
    },
    {
      title: "Sustainability Pressure",
      desc: "Corporations face massive carbon tax penalties and ESG reporting obligations.",
      icon: <Leaf className="w-5 h-5 text-red-500" />
    }
  ];

  const solutions = [
    {
      title: "100% Electric Fleets",
      desc: "Save up to 45% in operating costs with commercial EVs and swap battery integrations.",
      icon: <Zap className="w-5 h-5 text-brand-green" />
    },
    {
      title: "Dynamic AI Routing",
      desc: "Proprietary Kadam OS charts optimal multi-drop routes reducing dispatch times.",
      icon: <Cpu className="w-5 h-5 text-brand-green" />
    },
    {
      title: "Turnkey Operations",
      desc: "We manage driver hiring, training, payroll, compliance, and preventative maintenance.",
      icon: <CheckCircle className="w-5 h-5 text-brand-green" />
    },
    {
      title: "Decarbonization Dashboard",
      desc: "Direct metrics logging exact CO2 offsets for compliance and green brand PR.",
      icon: <Leaf className="w-5 h-5 text-brand-green" />
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/10 text-brand-green uppercase tracking-widest mb-4">
            Operations Analysis
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-brand-dark leading-tight">
            Decarbonizing Supply Chains While <span className="text-gradient">Maximizing Margins</span>
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-lg">
            Traditional logistics is bottlenecked by rising fuel prices, operational silos, and carbon mandates. Kadam provides a unified EV platform to solve all three.
          </p>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Challenges Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100 shrink-0">
                <ShieldAlert className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-brand-dark">Industry Bottlenecks</h3>
                <p className="text-xs text-slate-400 font-semibold tracking-wide uppercase">The Cost of Staying Legacy</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              {challenges.map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 hover:border-red-200/60 hover:bg-white hover:shadow-lg hover:shadow-red-500/5 transition duration-300 relative overflow-hidden group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300 shrink-0">
                    {item.icon}
                  </div>
                  <h4 className="font-display font-extrabold text-slate-800 text-base mb-2">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center border border-brand-green/20 shrink-0">
                <Zap className="w-5 h-5 text-brand-green fill-brand-green" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-brand-dark">Kadam Breakthroughs</h3>
                <p className="text-xs text-brand-green font-semibold tracking-wide uppercase">Smart Green Mobility</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              {solutions.map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-brand-green/[0.02] p-6 rounded-2xl border border-brand-green/10 hover:border-brand-green/30 hover:bg-white hover:shadow-lg hover:shadow-brand-green/5 transition duration-300 relative overflow-hidden group"
                >
                  {/* Glowing border glow for green card */}
                  <span className="absolute top-0 right-0 w-8 h-8 bg-brand-green/5 rounded-full blur-xl group-hover:scale-150 transition" />
                  
                  <div className="w-10 h-10 rounded-xl bg-white border border-brand-green/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-brand-green group-hover:text-white transition duration-300 shrink-0">
                    <span className="group-hover:text-white transition duration-300">
                      {item.icon}
                    </span>
                  </div>
                  <h4 className="font-display font-extrabold text-slate-800 text-base mb-2">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
