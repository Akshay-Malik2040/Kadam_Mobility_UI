import { ShoppingBag, Truck, Zap, ShoppingCart, Award } from "lucide-react";

export default function TrustedBy() {
  const industries = [
    {
      name: "E-Commerce Giants",
      icon: <ShoppingBag className="w-6 h-6" />,
      desc: "High-volume city deliveries",
      brand: "Amazon & Flipkart Scale"
    },
    {
      name: "Quick Commerce",
      icon: <Zap className="w-6 h-6" />,
      desc: "10-minute delivery networks",
      brand: "Blinkit, Zepto & Instamart Scale"
    },
    {
      name: "Online Grocery",
      icon: <ShoppingCart className="w-6 h-6" />,
      desc: "Temperature-sensitive routes",
      brand: "BigBasket & JioMart Scale"
    },
    {
      name: "Enterprise Logistics",
      icon: <Truck className="w-6 h-6" />,
      desc: "B2B middle-mile transport",
      brand: "Delhivery & BlueDart Scale"
    }
  ];

  return (
    <section className="bg-white border-y border-slate-100 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Trust Statement */}
          <div className="lg:max-w-xs text-center lg:text-left shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 uppercase tracking-widest mb-2">
              <Award className="w-3.5 h-3.5 text-brand-green" /> Scale Partner
            </span>
            <h3 className="font-display font-extrabold text-lg text-brand-dark leading-snug">
              Trusted by India's fastest-growing logistics businesses.
            </h3>
          </div>

          {/* Grayscale Enterprise Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {industries.map((ind, idx) => (
              <div 
                key={idx} 
                className="group relative bg-slate-50 hover:bg-white p-5 rounded-2xl border border-slate-100 hover:border-brand-green/20 hover:shadow-md transition-all duration-300 flex items-center gap-4 cursor-default"
              >
                {/* Accent glow line inside card */}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-brand-green transition-all duration-300 group-hover:w-full rounded-b-2xl" />

                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-brand-green/10 flex items-center justify-center border border-slate-100 text-slate-400 group-hover:text-brand-green transition duration-300 shrink-0 shadow-sm">
                  {ind.icon}
                </div>
                
                <div>
                  <h4 className="font-display font-extrabold text-sm text-brand-dark tracking-tight">
                    {ind.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-semibold tracking-wide uppercase mt-0.5">
                    {ind.brand}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 font-medium hidden sm:block">
                    {ind.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
