import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Navigation, 
  BarChart3, 
  Map, 
  Activity, 
  TrendingDown, 
  CheckCircle,
  AlertTriangle,
  Cpu,
  ChevronRight,
  Shield,
  Zap,
  Battery
} from "lucide-react";

export default function TechPlatform() {
  const [activeTab, setActiveTab] = useState("tracking");
  const [activeVehicles, setActiveVehicles] = useState(142);
  const [co2Saved, setCo2Saved] = useState(5824.2);

  // Live value changes
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveVehicles(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        return Math.max(135, Math.min(150, prev + change));
      });
      setCo2Saved(prev => prev + 0.15);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      id: "tracking",
      title: "Real-Time Tracking & Geofencing",
      desc: "Instant live GPS telemetry mapping with instant SLA alerts, automatic geofencing boundaries, and speed violations tracking.",
      icon: <Map className="w-5 h-5" />
    },
    {
      id: "analytics",
      title: "Consolidated Fleet Analytics",
      desc: "Granular data visualizations covering energy cost per kilometer, aggregate speed margins, vehicle battery decay, and idle-time trends.",
      icon: <BarChart3 className="w-5 h-5" />
    },
    {
      id: "routing",
      title: "Route & Load Optimization",
      desc: "Algorithmically optimized multi-drop routes configured dynamically according to real-time cargo weight, terrain incline, and vehicle battery level.",
      icon: <Cpu className="w-5 h-5" />
    },
    {
      id: "performance",
      title: "Driver Performance Insights",
      desc: "Comprehensive dashboards analyzing acceleration rates, brake wear prevention, safety compliance grades, and average delivery times.",
      icon: <Activity className="w-5 h-5" />
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Light blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/3 w-[500px] h-[500px] bg-brand-green/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 w-[500px] h-[500px] bg-slate-100 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Copy and Feature Selector */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/10 text-brand-green uppercase tracking-widest">
              Proprietary Technology
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-brand-dark leading-tight">
              Technology That Powers <span className="text-gradient">Every Kilometer</span>
            </h2>
            
            <p className="text-slate-500 text-base leading-relaxed font-medium">
              We replace legacy guesswork with predictive telemetry. Our enterprise-grade software integrates directly with our custom EV systems, bringing total clarity to your last-mile logistics operations.
            </p>

            {/* Feature selector buttons */}
            <div className="space-y-3 pt-4">
              {features.map((feat) => {
                const isActive = activeTab === feat.id;
                return (
                  <button
                    key={feat.id}
                    onClick={() => setActiveTab(feat.id)}
                    className={`w-full text-left p-4 rounded-xl border flex gap-4 items-start transition-all duration-300 ${
                      isActive 
                        ? "bg-slate-50 border-brand-green shadow-sm translate-x-1" 
                        : "bg-white border-slate-100 hover:border-slate-200"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition ${
                      isActive ? "bg-brand-green text-white" : "bg-slate-50 text-slate-400"
                    }`}>
                      {feat.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-brand-dark flex items-center justify-between">
                        <span>{feat.title}</span>
                        {isActive && <ChevronRight className="w-4 h-4 text-brand-green" />}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{feat.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: High-Tech Dashboard Application Mockup */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="w-full bg-slate-950 rounded-3xl p-4 shadow-2xl border border-slate-900 glow-green-lg relative overflow-hidden">
              {/* Decorative app shine */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/[0.02] rounded-full blur-3xl pointer-events-none" />

              {/* Window header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-900 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800 block" />
                  <span className="font-mono text-slate-600 font-bold ml-2">Console / app.kadammobility.com</span>
                </div>
                <div className="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-brand-green font-mono font-bold animate-pulse">
                  LIVE CONNECTION
                </div>
              </div>

              {/* Main App Layout */}
              <div className="grid grid-cols-12 gap-3 mt-4">
                
                {/* Sidebar Mock */}
                <div className="col-span-3 hidden sm:block border-r border-slate-900 pr-3 space-y-4 text-[10px] text-slate-500 font-mono font-bold">
                  <div className="text-slate-600 uppercase tracking-widest text-[8px] mb-2">SYSTEM MENU</div>
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-slate-900 text-brand-green border border-slate-800/80">
                    <Map className="w-3.5 h-3.5" />
                    <span>Control Center</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-900/50 hover:text-slate-300 transition">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Analytics</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-900/50 hover:text-slate-300 transition">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>OS Config</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-900/50 hover:text-slate-300 transition">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Security Log</span>
                  </div>
                </div>

                {/* Dashboard Panel View */}
                <div className="col-span-12 sm:col-span-9 space-y-3 font-mono">
                  
                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-900/60 border border-slate-900 p-3 rounded-xl">
                      <div className="text-[8px] font-bold text-slate-500 uppercase">ACTIVE EVS</div>
                      <div className="text-sm font-black text-white mt-1">{activeVehicles}</div>
                    </div>
                    <div className="bg-slate-900/60 border border-slate-900 p-3 rounded-xl">
                      <div className="text-[8px] font-bold text-slate-500 uppercase">CO₂ PREVENTED</div>
                      <div className="text-sm font-black text-brand-green mt-1">{(co2Saved).toFixed(1)} Kg</div>
                    </div>
                    <div className="bg-slate-900/60 border border-slate-900 p-3 rounded-xl">
                      <div className="text-[8px] font-bold text-slate-500 uppercase">FLEET HEALTH</div>
                      <div className="text-sm font-black text-blue-400 mt-1">98.9%</div>
                    </div>
                  </div>

                  {/* Main Display Box based on active feature */}
                  <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 h-48 sm:h-56 relative overflow-hidden flex flex-col justify-between">
                    
                    {/* Simulated visual state */}
                    {activeTab === "tracking" && (
                      <div className="space-y-3 flex-grow flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span>GEOGRAPHIC VECTOR OVERLAY</span>
                          <span className="text-brand-green font-bold">GRID SYNCED</span>
                        </div>
                        {/* Map track representation */}
                        <div className="relative h-24 border border-slate-900 bg-slate-900/20 rounded flex items-center justify-center">
                          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:10px_10px] opacity-25" />
                          <div className="w-[80%] h-0.5 bg-slate-800 relative">
                            {/* Animated vector path */}
                            <span className="absolute left-[30%] -top-1 w-2.5 h-2.5 rounded-full bg-brand-green animate-ping" />
                            <span className="absolute left-[30%] -top-0.5 w-1.5 h-1.5 rounded-full bg-brand-green" />
                            <span className="absolute left-[70%] -top-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                            <span className="absolute left-[70%] -top-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          </div>
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-400">
                          <span>DL-3C-0948: Noida Sector 12 -&gt; Sector 62</span>
                          <span className="font-bold text-brand-green">SLA STABLE</span>
                        </div>
                      </div>
                    )}

                    {activeTab === "analytics" && (
                      <div className="space-y-3 flex-grow flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span>AGGREGATE COST ANALYSIS</span>
                          <span>7 DAY HISTORY</span>
                        </div>
                        {/* Simulated Bar Chart */}
                        <div className="flex items-end justify-around h-24 pt-2">
                          {[30, 45, 60, 50, 75, 90, 85].map((val, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-1 w-6">
                              <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${val}%` }}
                                transition={{ duration: 0.5 }}
                                className={`w-full rounded-t ${idx === 5 ? "bg-brand-green" : "bg-slate-800"}`} 
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-400">
                          <span>Average cost: <span className="text-brand-green">₹1.2 / Km</span> (ICE cost: ₹6.8/Km)</span>
                          <span className="font-bold text-brand-green">-82.3% SAVING</span>
                        </div>
                      </div>
                    )}

                    {activeTab === "routing" && (
                      <div className="space-y-3 flex-grow flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span>DYNAMIC RANGE ESTIMATOR</span>
                          <span>LOAD PROFILED</span>
                        </div>
                        <div className="space-y-2.5 py-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">Payload weight:</span>
                            <span className="text-white font-bold">180 Kg</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">Drag coefficients:</span>
                            <span className="text-white font-bold">Optimized (0.32 cd)</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">Projected range:</span>
                            <span className="text-brand-green font-bold">114 Km (Remaining)</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-[9px] text-slate-400">
                          <CheckCircle className="w-3.5 h-3.5 text-brand-green shrink-0" />
                          <span>Battery thermal limits within acceptable parameters (34°C).</span>
                        </div>
                      </div>
                    )}

                    {activeTab === "performance" && (
                      <div className="space-y-3 flex-grow flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span>DRIVER SAFETY SCORECARD</span>
                          <span>ALL ACTIVE PILOTS</span>
                        </div>
                        <div className="space-y-2 py-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-400">Average Compliance:</span>
                            <span className="text-brand-green font-bold">Grade A (97.4%)</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-400">Speed Limits Met:</span>
                            <span className="text-white font-bold">99.8% compliance</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-400">Accident Margin:</span>
                            <span className="text-white font-bold">0% incident index</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-[9px] text-slate-400">
                          <Shield className="w-3.5 h-3.5 text-brand-green shrink-0" />
                          <span>All driver licenses verified via national registry integrations.</span>
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Alarm Feed */}
                  <div className="border-t border-slate-900 pt-2 flex items-center justify-between text-[8px] text-slate-500">
                    <span>OS VERSION: KADAM-3.1.2</span>
                    <span className="text-slate-600">CONNECTED TO CLOUD NET</span>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
