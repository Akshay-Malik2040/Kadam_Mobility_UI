import { useState } from "react";
import { Leaf, Trees, Fuel, Award, ArrowRight } from "lucide-react";

export default function Sustainability() {
  const [fleetSize, setFleetSize] = useState(25);
  const [dailyKm, setDailyKm] = useState(80);

  // Constants for calculations
  // ICE emissions: ~0.12 kg CO2 per km for 2W/3W average
  // Kadam EV emissions: ~0.03 kg CO2 per km (including grid carbon offset)
  // CO2 saved per km = 0.09 kg
  const co2SavedPerKm = 0.09;
  
  // Fuel cost: ICE average cost per km (fuel + upkeep) = ₹4.50
  // EV average cost per km (charging + lease maintenance offset) = ₹1.20
  // Saving per km = ₹3.30
  const fuelSavingPerKm = 3.30;

  // Yearly calculations
  const totalKmPerDay = fleetSize * dailyKm;
  const yearlyKm = totalKmPerDay * 300; // Assuming 300 operational days
  
  const yearlyCo2SavedTons = ((yearlyKm * co2SavedPerKm) / 1000).toFixed(1);
  const monthlyFuelSavingInr = Math.round((totalKmPerDay * 30 * fuelSavingPerKm));
  const equivalentTrees = Math.round(yearlyCo2SavedTons * 45); // ~45 trees offset 1 ton of CO2/year

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left side: Infographic Copy */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/10 text-brand-green uppercase tracking-widest">
              ESG Compliance
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-brand-dark leading-tight">
              Driving India's Green <span className="text-gradient">Mobility Revolution</span>
            </h2>
            
            <p className="text-slate-500 text-base leading-relaxed font-medium">
              Logistics is currently responsible for over 14% of India’s urban tailpipe carbon emissions. Switching to Kadam's electric fleet is the single fastest way to achieve net-zero warehousing SLAs.
            </p>

            {/* Infographic facts grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 bg-white border border-slate-100 rounded-2xl">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-brand-green flex items-center justify-center mb-3">
                  <Trees className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-sm text-brand-dark">Zero Tailpipe Emission</h4>
                <p className="text-[11px] text-slate-400 mt-1 font-semibold tracking-wide uppercase">100% CLEAN GRID POWER</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-2xl">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-brand-green flex items-center justify-center mb-3">
                  <Fuel className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-sm text-brand-dark">Resource Preservation</h4>
                <p className="text-[11px] text-slate-400 mt-1 font-semibold tracking-wide uppercase">REPLACE CRUDE IMPORT DEBT</p>
              </div>
            </div>
          </div>

          {/* Right side: Interactive Carbon Offset Calculator */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl shadow-slate-100">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-brand-dark">Sustainability Calculator</h3>
                  <p className="text-xs text-slate-400 font-semibold tracking-wide uppercase">Estimate Your Net-Zero Impact</p>
                </div>
              </div>

              {/* Calculator sliders */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>PROJECTED FLEET SIZE</span>
                    <span className="text-brand-green text-sm">{fleetSize} EVs</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    step="5"
                    value={fleetSize}
                    onChange={(e) => setFleetSize(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-green"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                    <span>5 VEHICLES</span>
                    <span>200 VEHICLES</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>DAILY DISTANCE PER VEHICLE</span>
                    <span className="text-brand-green text-sm">{dailyKm} Km</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="180"
                    step="10"
                    value={dailyKm}
                    onChange={(e) => setDailyKm(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-green"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                    <span>30 KM</span>
                    <span>180 KM</span>
                  </div>
                </div>
              </div>

              {/* Results grid */}
              <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-5 mt-8">
                <div className="text-center p-2 border-r border-slate-200">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">CO₂ Saved / Yr</div>
                  <div className="text-lg sm:text-2xl font-black font-display text-brand-green mt-1">
                    {yearlyCo2SavedTons}t
                  </div>
                </div>
                <div className="text-center p-2 border-r border-slate-200">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Fuel Saved / Mo</div>
                  <div className="text-lg sm:text-2xl font-black font-display text-brand-green mt-1">
                    ₹{(monthlyFuelSavingInr / 1000).toFixed(0)}k
                  </div>
                </div>
                <div className="text-center p-2">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Trees Eqv.</div>
                  <div className="text-lg sm:text-2xl font-black font-display text-brand-green mt-1">
                    {equivalentTrees.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Action trigger */}
              <div className="mt-8 text-center sm:text-right">
                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className="inline-flex items-center gap-2 bg-brand-dark hover:bg-brand-green text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl transition duration-300 shadow-md shadow-brand-dark/10 hover:shadow-brand-green/20"
                >
                  <span>Lock In Sustainability Plan</span>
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
