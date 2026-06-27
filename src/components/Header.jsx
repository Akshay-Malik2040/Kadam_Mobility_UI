import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Fleet", href: "#fleet" },
    { name: "Careers", href: "#careers" },
    { name: "Contact", href: "#contact" }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo */}
          <a href="#home" onClick={(e) => handleNavClick(e, "#home")} className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 overflow-hidden rounded-xl bg-brand-green/10 flex items-center justify-center border border-brand-green/20 group-hover:border-brand-green/40 transition">
              <img
                src="/logo.png"
                alt="Kadam Mobility Logo"
                className="w-7 h-7 object-contain transition-transform duration-300 group-hover:scale-110"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <span className="hidden text-brand-green font-extrabold text-lg">K</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight text-brand-dark flex items-center gap-1">
                KADAM <span className="text-brand-green">MOBILITY</span>
              </span>
              <span className="text-[9px] tracking-[0.2em] font-semibold text-slate-400 group-hover:text-brand-green transition duration-300">
                LOGISTICS REDEFINED
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative font-medium text-sm text-slate-600 hover:text-brand-green transition duration-200 py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-green transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+91XXXXXXXXXX" 
              className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-green transition"
            >
              <Phone className="w-4 h-4 text-brand-green" />
              <span>+91 XXXXX XXXXX</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="relative inline-flex items-center gap-2 bg-brand-dark hover:bg-brand-green text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-md shadow-brand-dark/10 hover:shadow-brand-green/20 hover:-translate-y-0.5 group overflow-hidden"
            >
              <span className="relative z-10">Book Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            aria-label="Toggle navigation"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 pt-24 pb-8 bg-white/95 backdrop-blur-lg shadow-xl border-b border-slate-200/80 z-40 md:hidden"
          >
            <div className="px-6 flex flex-col gap-5">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-lg font-bold text-slate-800 hover:text-brand-green transition"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <hr className="border-slate-100 my-2" />
              
              <div className="flex flex-col gap-4">
                <a 
                  href="tel:+91XXXXXXXXXX" 
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-50 border border-slate-100 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  <Phone className="w-4 h-4 text-brand-green" />
                  <span>Call +91 XXXXX XXXXX</span>
                </a>
                
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green/90 text-white font-bold py-3 rounded-xl text-center shadow-lg shadow-brand-green/20"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
