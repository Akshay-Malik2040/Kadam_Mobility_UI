import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-900 overflow-hidden relative">
      {/* Visual Accent Ambient Glows */}
      <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/4 w-[400px] h-[400px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#home" onClick={handleScrollToTop} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-green/20 flex items-center justify-center border border-brand-green/30">
                <img
                  src="/logo.png"
                  alt="Kadam Mobility Logo"
                  className="w-7 h-7 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <span className="hidden text-brand-green font-extrabold text-lg">K</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-tight text-white flex items-center gap-1">
                  KADAM <span className="text-brand-green">MOBILITY</span>
                </span>
                <span className="text-[9px] tracking-[0.2em] font-semibold text-slate-500">
                  LOGISTICS REDEFINED
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Accelerating India's transition to sustainable logistics with enterprise EV fleet management, zero-emission last-mile delivery, and predictive fleet telematics.
            </p>

            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-white tracking-wide uppercase">Subscribe to Fleet Insights</h4>
              <div className="flex max-w-sm">
                <input
                  type="email"
                  placeholder="Enter company email"
                  className="flex-grow bg-slate-900 border border-slate-800 text-slate-100 text-sm rounded-l-xl px-4 py-3 focus:outline-none focus:border-brand-green transition"
                />
                <button className="bg-brand-green hover:bg-brand-green/90 text-white rounded-r-xl px-4 flex items-center justify-center transition group">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-display font-bold text-white text-sm tracking-wider uppercase mb-6">
              Services
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              {["Fleet Management", "Last Mile Delivery", "EV Leasing", "Charging Solutions"].map((item) => (
                <li key={item}>
                  <a href="#services" className="hover:text-brand-green transition duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-display font-bold text-white text-sm tracking-wider uppercase mb-6">
              Company
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              {["About Us", "Fleet & Tech", "Sustainability Pledge", "Careers", "Newsroom"].map((item) => (
                <li key={item}>
                  <a 
                    href={item === "Careers" ? "#careers" : item === "About Us" ? "#about" : "#home"} 
                    className="hover:text-brand-green transition duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-white text-sm tracking-wider uppercase mb-6">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <span>
                  Corporate Office:<br />
                  Sector 62, Noida, UP,<br />
                  India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-green" />
                <a href="mailto:info@kadammobility.com" className="hover:text-brand-green transition">
                  info@kadammobility.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-green" />
                <a href="tel:+91XXXXXXXXXX" className="hover:text-brand-green transition">
                  +91 XXXXX XXXXX
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Social & Legal */}
        <div className="border-t border-slate-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © {currentYear} Kadam Mobility Private Limited. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-brand-green/10 hover:text-brand-green flex items-center justify-center border border-slate-800/80 transition"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-brand-green/10 hover:text-brand-green flex items-center justify-center border border-slate-800/80 transition"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-brand-green/10 hover:text-brand-green flex items-center justify-center border border-slate-800/80 transition"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-brand-green transition">Privacy Policy</a>
            <a href="#" className="hover:text-brand-green transition">Terms of Service</a>
            <a href="#" className="hover:text-brand-green transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
