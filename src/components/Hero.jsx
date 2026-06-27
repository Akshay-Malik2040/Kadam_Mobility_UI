import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { ArrowRight, Play, Compass, ShieldCheck, BatteryCharging, Zap, MapPin, CheckCircle } from "lucide-react";

// Counter component for animated counts
function Counter({ value, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    // Extract number from value string, e.g. "10,000" -> 10000
    const end = parseInt(value.replace(/[,+]/g, ""), 10);
    if (isNaN(end)) {
      setCount(value);
      return;
    }
    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        clearInterval(timer);
        setCount(value);
      } else {
        setCount(start.toLocaleString() + suffix);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration, suffix]);

  return <span>{count}</span>;
}

export default function Hero() {
  const controls = useAnimation();
  const [activeTab, setActiveTab] = useState("map");
  const [telemetryLogs, setTelemetryLogs] = useState([
    { id: 1, car: "EV-DEL-042", task: "Noida Hub -> Greater Noida", status: "In Transit", val: "84%" },
    { id: 2, car: "EV-MUM-115", task: "Andheri Hub -> Bandra Delivery", status: "Charging", val: "95%" },
    { id: 3, car: "EV-BLR-089", task: "Whitefield Hub -> Indiranagar", status: "Delivered", val: "100%" }
  ]);

  // Simulate live telemetry log updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryLogs(prev => {
        const copy = [...prev];
        const randomCarIndex = Math.floor(Math.random() * copy.length);
        const states = ["In Transit", "Delivered", "Departed Hub", "Charging"];
        const randomState = states[Math.floor(Math.random() * states.length)];
        let randomVal = "90%";
        if (randomState === "Charging") randomVal = Math.floor(40 + Math.random() * 50) + "%";
        else if (randomState === "Delivered") randomVal = "100%";
        else randomVal = Math.floor(60 + Math.random() * 30) + "%";

        copy[randomCarIndex] = {
          ...copy[randomCarIndex],
          status: randomState,
          val: randomVal
        };
        return copy;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const servicesSection = document.querySelector("#services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <section id="home" className="relative pt-32 pb-24 lg:pt-40 lg:pb-36 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Curved glowing lights */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[700px] h-[700px] rounded-full bg-brand-green/10 blur-[130px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] rounded-full bg-emerald-400/5 blur-[120px] -z-10 pointer-events-none" />

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Hero Main Copy */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 text-center lg:text-left space-y-6"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-brand-green/10 text-brand-green border border-brand-green/20 uppercase tracking-widest shadow-sm">
              <Zap className="w-3.5 h-3.5 fill-brand-green" /> Enterprise EV Fleet Platform
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-brand-dark leading-[1.05]"
            >
              Powering India's<br />
              <span className="text-gradient">Electric Last-Mile</span><br />
              Logistics
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-slate-600 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium"
            >
              End-to-end EV fleet solutions including smart vehicles, professionally trained drivers, localized charging networks, and enterprise-grade telemetry operations.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4"
            >
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="group flex items-center justify-center bg-brand-green hover:bg-brand-green/95 text-white font-bold px-8 py-4 rounded-xl transition duration-300 shadow-lg shadow-brand-green/25 hover:shadow-brand-green/45 hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#services"
                onClick={handleScrollToServices}
                className="flex items-center justify-center border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold px-8 py-4 rounded-xl transition duration-300 hover:border-slate-300"
              >
                <Play className="mr-2 w-4 h-4 fill-slate-700 stroke-none" />
                <span>Explore Solutions</span>
              </a>
            </motion.div>

            {/* Floating Statistics Cards Grid */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 gap-4 pt-10 border-t border-slate-100"
            >
              {[
                { value: "10,000+", label: "Deliveries Daily", icon: <CheckCircle className="w-5 h-5 text-brand-green" /> },
                { value: "500+", label: "Commercial EVs", icon: <Zap className="w-5 h-5 text-brand-green" /> },
                { value: "20+", label: "Cities Served", icon: <MapPin className="w-5 h-5 text-brand-green" /> },
                { value: "98%", label: "Fleet Uptime", icon: <ShieldCheck className="w-5 h-5 text-brand-green" /> },
              ].map((stat, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-100/80 shadow-sm hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 shrink-0">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black font-display text-brand-dark tracking-tight">
                      <Counter value={stat.value.replace(/[^0-9]/g, "")} suffix={stat.value.replace(/[0-9,]/g, "")} />
                    </div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
          
          {/* Interactive Live Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: "spring", duration: 1, delay: 0.2 }}
            className="lg:col-span-6 flex justify-center w-full"
          >
            <div className="w-full max-w-lg lg:max-w-none bg-slate-900 rounded-3xl p-4 shadow-2xl border border-slate-800 glow-green relative">
              
              {/* Header of Dashboard Mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500 block" />
                  <span className="w-3 h-3 rounded-full bg-green-500 block" />
                  <span className="text-xs font-semibold font-display text-slate-400 ml-2">KADAM OS v2.4</span>
                </div>
                <div className="flex gap-2">
                  {["map", "logs"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-xs font-semibold px-3 py-1 rounded-lg transition uppercase tracking-wider ${
                        activeTab === tab 
                          ? "bg-brand-green text-white" 
                          : "text-slate-400 hover:text-white bg-slate-800/50"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="relative h-64 md:h-80 overflow-hidden my-4 bg-slate-950 rounded-xl border border-slate-800/80">
                
                {activeTab === "map" ? (
                  // Map Simulation View
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    {/* Simulated Map Coordinates Grid */}
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />
                    
                    {/* Glowing hub rings */}
                    <div className="absolute top-[30%] left-[30%] w-16 h-16 rounded-full border border-brand-green/20 bg-brand-green/5 animate-ping" />
                    <div className="absolute top-[30%] left-[30%] w-4 h-4 rounded-full bg-brand-green border border-white flex items-center justify-center shadow-lg shadow-brand-green/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                    </div>

                    <div className="absolute bottom-[25%] right-[25%] w-24 h-24 rounded-full border border-emerald-500/20 bg-emerald-500/5 animate-pulse" />
                    <div className="absolute bottom-[25%] right-[25%] w-4 h-4 rounded-full bg-emerald-500 border border-white flex items-center justify-center shadow-lg shadow-emerald-500/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                    </div>

                    {/* Animating Vehicle Dots */}
                    <motion.div
                      animate={{
                        x: [-60, 40, -60],
                        y: [-20, 60, -20]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 8,
                        ease: "easeInOut"
                      }}
                      className="absolute top-[40%] left-[45%] p-1 bg-brand-green rounded-lg shadow-lg flex items-center gap-1 border border-white/20"
                    >
                      <Zap className="w-2.5 h-2.5 text-white" />
                      <span className="text-[8px] text-white font-mono font-bold">EV-042</span>
                    </motion.div>

                    <motion.div
                      animate={{
                        x: [60, -40, 60],
                        y: [40, -40, 40]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 10,
                        ease: "linear"
                      }}
                      className="absolute top-[50%] left-[50%] p-1 bg-emerald-500 rounded-lg shadow-lg flex items-center gap-1 border border-white/20"
                    >
                      <Zap className="w-2.5 h-2.5 text-white" />
                      <span className="text-[8px] text-white font-mono font-bold">EV-115</span>
                    </motion.div>

                    {/* HUD Overlays */}
                    <div className="absolute bottom-3 left-3 bg-slate-900/80 border border-slate-800 p-2 rounded-lg backdrop-blur-sm">
                      <div className="text-[9px] font-bold text-slate-400">ACTIVE TRIPS</div>
                      <div className="text-sm font-black text-brand-green">147 Fleet Units</div>
                    </div>

                    <div className="absolute top-3 right-3 bg-slate-900/80 border border-slate-800 p-2 rounded-lg backdrop-blur-sm">
                      <div className="text-[9px] font-bold text-slate-400">SYS STATUS</div>
                      <div className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block animate-pulse" />
                        OPTIMAL
                      </div>
                    </div>
                  </div>
                ) : (
                  // Telemetry Logs view
                  <div className="p-4 space-y-3 font-mono">
                    <div className="text-slate-500 text-xs">// Live Operations Feed</div>
                    <div className="space-y-2">
                      {telemetryLogs.map((log) => (
                        <div key={log.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-lg bg-slate-900/50 border border-slate-800 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded bg-brand-green/20 text-brand-green font-bold text-[10px]">{log.car}</span>
                            <span className="text-slate-300 font-semibold">{log.task}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-1 sm:mt-0">
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                              log.status === "Delivered" ? "bg-emerald-500/20 text-emerald-400" :
                              log.status === "Charging" ? "bg-blue-500/20 text-blue-400" :
                              "bg-yellow-500/20 text-yellow-400"
                            }`}>{log.status}</span>
                            <span className="text-slate-400 font-bold">{log.val}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Quick Analytics Bar */}
              <div className="grid grid-cols-3 gap-2 text-center border-t border-slate-800 pt-3">
                <div className="p-2 rounded bg-slate-800/40 border border-slate-800/50">
                  <div className="text-[10px] font-bold text-slate-500 uppercase">CO₂ Saved</div>
                  <div className="text-sm font-black text-white mt-0.5">5,824 Kg</div>
                </div>
                <div className="p-2 rounded bg-slate-800/40 border border-slate-800/50">
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Uptime</div>
                  <div className="text-sm font-black text-brand-green mt-0.5">99.85%</div>
                </div>
                <div className="p-2 rounded bg-slate-800/40 border border-slate-800/50">
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Avg Charge</div>
                  <div className="text-sm font-black text-blue-400 mt-0.5">82.4%</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
