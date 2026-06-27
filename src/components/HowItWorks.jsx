import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Truck, 
  UserCheck, 
  BatteryCharging, 
  Tv, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  MapPin,
  Cpu
} from "lucide-react";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Business Requirement",
      tagline: "Customizing Fleet Specifications",
      desc: "We analyze your delivery density, payload capacity, and daily distance needs. We then customize vehicle volume (2-wheelers vs 3-wheelers vs 4-wheelers) and route structures to suit your specific operational targets.",
      icon: <Building2 className="w-5 h-5" />,
      visualType: "analysis",
      details: {
        label: "Operational Profile",
        items: ["Payload profiling", "SLA mapping", "Route range requirements"]
      }
    },
    {
      title: "Vehicle Deployment",
      tagline: "Commercial Grade EV Fleet Allocation",
      desc: "Vehicles are customized with your company's branding and cargo cargo configurations, safety restraints, or refrigeration packages. We deploy them directly to regional distribution hubs.",
      icon: <Truck className="w-5 h-5" />,
      visualType: "vehicle",
      details: {
        label: "Deployment Specs",
        items: ["Custom cargo box configurations", "High density Lithium cells", "Branded wrapping options"]
      }
    },
    {
      title: "Driver Onboarding",
      tagline: "Trained Professional Driver Fleet",
      desc: "Drivers undergo background checks, license verification, safety courses, and specialized training in smart-app usage, customer service, and defensive driving.",
      icon: <UserCheck className="w-5 h-5" />,
      visualType: "driver",
      details: {
        label: "Compliance Metrics",
        items: ["Police verification cleared", "Defensive driving certified", "Kadam App competency check"]
      }
    },
    {
      title: "Charging Infrastructure",
      tagline: "Decentralized Charging Hub Ecosystem",
      desc: "We install custom high-speed fast charging setups directly inside or near your warehouses, and grant your drivers unlimited access to Kadam's fast-charge swap stations across the city.",
      icon: <BatteryCharging className="w-5 h-5" />,
      visualType: "charging",
      details: {
        label: "Charging Network",
        items: ["Dedicated warehouse DC fast chargers", "10-minute battery swap hubs", "99.9% power grid backup"]
      }
    },
    {
      title: "Fleet Monitoring",
      tagline: "Real-time Telemetry & Live Control",
      desc: "Our centralized command center monitors battery status, temperature, route adherence, speed limits, and vehicle health parameters 24/7 to preemptively handle issues.",
      icon: <Tv className="w-5 h-5" />,
      visualType: "monitoring",
      details: {
        label: "Command Variables",
        items: ["Active battery state-of-health", "Real-time geofence tracking", "Driver fatigue indicators"]
      }
    },
    {
      title: "Optimized Deliveries",
      tagline: "SLA Maximization & Route Efficiency",
      desc: "Real-time traffic mapping, dynamic dispatch, and intelligent batched routes ensure maximum drop rates, minimum dead-miles, and cost-effective last-mile operations.",
      icon: <TrendingUp className="w-5 h-5" />,
      visualType: "deliveries",
      details: {
        label: "SLA Results",
        items: ["99.8% on-time delivery rate", "45% operational fuel saving", "Zero tailpipe emissions logged"]
      }
    }
  ];

  return (
    <section id="fleet" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
      {/* Light highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/3 w-[500px] h-[500px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/10 text-brand-green uppercase tracking-widest mb-4">
            Our Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-brand-dark leading-tight">
            How Kadam Powers Your <span className="text-gradient">Logistics Supply Chain</span>
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-lg">
            From initial audit to optimized daily operations, we handle the vehicle, charging, driver, and routing, providing a seamless turnkey transition.
          </p>
        </div>

        {/* Interactive Split Timeline */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left: Step selection navigation list */}
          <div className="lg:col-span-5 space-y-3 flex flex-col justify-between">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex gap-4 items-start ${
                    isActive 
                      ? "bg-white border-brand-green shadow-md shadow-brand-green/5 translate-x-1" 
                      : "bg-transparent border-slate-200/60 hover:bg-slate-100/50 hover:border-slate-300"
                  }`}
                >
                  {/* Step indicator */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                    isActive 
                      ? "bg-brand-green text-white" 
                      : "bg-slate-200 text-slate-500"
                  }`}>
                    {idx + 1}
                  </div>

                  <div>
                    <h3 className={`font-display font-extrabold text-sm sm:text-base leading-snug transition-colors ${
                      isActive ? "text-brand-dark" : "text-slate-600"
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`text-xs font-semibold uppercase mt-0.5 tracking-wider transition-colors ${
                      isActive ? "text-brand-green" : "text-slate-400"
                    }`}>
                      {step.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed content visual viewer */}
          <div className="lg:col-span-7 flex">
            <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg shadow-slate-100 flex flex-col justify-between relative overflow-hidden">
              {/* Background ambient ring */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-green/[0.03] rounded-full translate-x-1/4 -translate-y-1/4" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 flex-grow flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Visual Badge representing current category */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 text-slate-600 border border-slate-100 text-xs font-bold font-mono">
                      <span className="text-brand-green">{steps[activeStep].icon}</span>
                      <span>PHASE 0{activeStep + 1}</span>
                    </div>

                    <h3 className="font-display font-black text-2xl sm:text-3xl text-brand-dark leading-tight">
                      {steps[activeStep].tagline}
                    </h3>

                    <p className="text-slate-500 text-sm leading-relaxed">
                      {steps[activeStep].desc}
                    </p>
                  </div>

                  {/* Interactive Details Mockup Graphics */}
                  <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 text-white font-mono mt-6">
                    <div className="flex justify-between items-center pb-3 border-b border-slate-800 text-[10px] text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-brand-green block animate-pulse" />
                        <span>LIVE PIPELINE INTERACTION</span>
                      </div>
                      <div>SECURE ACCESS</div>
                    </div>

                    <div className="py-4 space-y-3">
                      <div className="text-xs text-brand-green font-bold uppercase tracking-wider">
                        {steps[activeStep].details.label}
                      </div>
                      
                      <div className="space-y-2">
                        {steps[activeStep].details.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-xs text-slate-300">
                            <span className="text-brand-green font-extrabold">&gt;</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Step specific UI graphics */}
                    <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-[10px] text-slate-400">
                      <span>STATUS: PENDING IMPLEMENTATION</span>
                      <span className="text-brand-green font-bold">READY</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Consultation Navigation Link */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Ready to deploy?</span>
                <a 
                  href="#contact" 
                  className="flex items-center gap-1.5 text-xs font-bold text-brand-green hover:underline uppercase tracking-widest"
                >
                  <span>Build Fleet Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
