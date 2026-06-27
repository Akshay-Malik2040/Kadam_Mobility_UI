import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Truck, CheckCircle2, ShieldCheck, MapPin, Leaf } from "lucide-react";

// CountUp component triggers counting when in view
function ActiveCounter({ value, suffix = "", delay = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const hasDecimal = value.includes(".");

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value.replace(/[^0-9]/g, ""), 10);
    const duration = 2.5; // seconds
    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);

    let timer;
    const startDelayTimer = setTimeout(() => {
      timer = setInterval(() => {
        start += Math.ceil(end / 80); // Step speed
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, incrementTime);
    }, delay * 1000);

    return () => {
      clearTimeout(startDelayTimer);
      if (timer) clearInterval(timer);
    };
  }, [value, isInView, delay]);

  const displayValue = hasDecimal 
    ? ((count / 10) % 1 === 0 ? (count / 10).toFixed(0) : (count / 10).toFixed(1))
    : count.toLocaleString();

  return (
    <span ref={ref} className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-brand-green tracking-tight">
      {displayValue}{suffix}
    </span>
  );
}

export default function ImpactMetrics() {
  const metrics = [
    {
      value: "500",
      suffix: "+",
      label: "Electric Vehicles",
      desc: "Operational across commercial grids",
      icon: <Truck className="w-5 h-5 text-brand-green" />
    },
    {
      value: "1.0",
      suffix: "M+",
      label: "Deliveries Completed",
      desc: "SLA compliance under 99.8%",
      icon: <CheckCircle2 className="w-5 h-5 text-brand-green" />
    },
    {
      value: "50",
      suffix: "+",
      label: "Enterprise Clients",
      desc: "Fastest-growing brand partners",
      icon: <ShieldCheck className="w-5 h-5 text-brand-green" />
    },
    {
      value: "20",
      suffix: "+",
      label: "Cities Served",
      desc: "National tier-1 and tier-2 presence",
      icon: <MapPin className="w-5 h-5 text-brand-green" />
    },
    {
      value: "5000",
      suffix: "+",
      label: "Tons CO₂ Saved",
      desc: "Aggregate carbon offsets logged",
      icon: <Leaf className="w-5 h-5 text-brand-green" />
    }
  ];

  return (
    <section className="bg-slate-950 text-white py-20 lg:py-28 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-brand-green/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/20 text-brand-green uppercase tracking-widest mb-4">
            Platform Scale
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white leading-tight">
            Our Metrics Speak of <span className="text-gradient-electric">National Scale</span>
          </h2>
          <p className="mt-4 text-slate-400 font-medium text-base">
            Every kilometer driven by Kadam fleets lowers fuel reliance and offsets tailpipe emissions. Here is what we have accomplished so far.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {metrics.map((metric, idx) => (
            <div 
              key={idx} 
              className="bg-slate-900/40 border border-slate-900 p-6 rounded-3xl text-center space-y-4 hover:border-slate-800 hover:bg-slate-900/60 transition duration-300 flex flex-col justify-between"
            >
              {/* Icon container */}
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center mx-auto shadow-inner">
                {metric.icon}
              </div>

              <div>
                <div className="block">
                  <ActiveCounter value={metric.value} suffix={metric.suffix} delay={idx * 0.15} />
                </div>
                <h3 className="font-display font-bold text-sm text-white mt-3 leading-snug">
                  {metric.label}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 font-medium leading-relaxed">
                  {metric.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
