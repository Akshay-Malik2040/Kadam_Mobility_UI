import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Award, CheckCircle, Send, Users, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    fleetSize: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    if (!formData.company.trim()) tempErrors.company = "Company name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Enter a valid email address";
    }

    const phoneRegex = /^[0-9+() -]{10,15}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ""))) {
      tempErrors.phone = "Enter a valid phone number (10+ digits)";
    }

    if (!formData.fleetSize) tempErrors.fleetSize = "Please specify projected fleet size";
    if (!formData.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on input change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        fleetSize: "",
        message: ""
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/4 right-0 translate-x-1/3 w-[500px] h-[500px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -translate-x-1/3 w-[500px] h-[500px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Office Contacts and presence */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/20 text-brand-green uppercase tracking-widest">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white leading-tight">
                Let’s Optimize Your <span className="text-gradient-electric">Fleet Operations</span>
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                Whether you need a full fleet replacement, warehouse charging installations, or dedicated telemetry software integration, Kadam has you covered.
              </p>
            </div>

            {/* Support listings */}
            <div className="space-y-6 pt-2">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Noida HQ (Corporate Office)</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Sector 62, Noida, Uttar Pradesh, 201301
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Enterprise Sales Support</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    sales@kadammobility.com
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Response time: &lt; 2 hours during ops windows
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">24/7 Fleet Helpdesk</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </div>
            </div>

            {/* Credibility certifications preview */}
            <div className="p-5 rounded-2xl bg-slate-850 border border-slate-800 flex gap-4 items-center max-w-sm">
              <Award className="w-10 h-10 text-brand-green shrink-0" />
              <div>
                <h5 className="font-display font-bold text-xs text-white">ZEL-Certified Logistics Partner</h5>
                <p className="text-[10px] text-slate-400 mt-0.5 font-semibold uppercase tracking-wider">
                  Guaranteed environmental SLA audits
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Gen Form Card */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="w-full bg-slate-850 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative min-h-[500px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-350 tracking-wide uppercase">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. Rahul Sharma"
                          className={`w-full bg-slate-900 border text-white text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand-green transition ${
                            errors.name ? "border-red-500/80" : "border-slate-800"
                          }`}
                        />
                        {errors.name && (
                          <span className="text-[10px] text-red-400 font-bold flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 shrink-0" /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Company input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-350 tracking-wide uppercase">Company Name</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="e.g. QuickCart Logistics"
                          className={`w-full bg-slate-900 border text-white text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand-green transition ${
                            errors.company ? "border-red-500/80" : "border-slate-800"
                          }`}
                        />
                        {errors.company && (
                          <span className="text-[10px] text-red-400 font-bold flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 shrink-0" /> {errors.company}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-350 tracking-wide uppercase">Work Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. rahul@company.com"
                          className={`w-full bg-slate-900 border text-white text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand-green transition ${
                            errors.email ? "border-red-500/80" : "border-slate-800"
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[10px] text-red-400 font-bold flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 shrink-0" /> {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-350 tracking-wide uppercase">Phone Number</label>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +91 98765 43210"
                          className={`w-full bg-slate-900 border text-white text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand-green transition ${
                            errors.phone ? "border-red-500/80" : "border-slate-800"
                          }`}
                        />
                        {errors.phone && (
                          <span className="text-[10px] text-red-400 font-bold flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 shrink-0" /> {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Fleet Size selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-350 tracking-wide uppercase">Projected Fleet Size</label>
                      <select
                        name="fleetSize"
                        value={formData.fleetSize}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-900 border text-slate-300 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand-green transition appearance-none cursor-pointer ${
                          errors.fleetSize ? "border-red-500/80" : "border-slate-800"
                        }`}
                      >
                        <option value="">Select projected EV deployment count...</option>
                        <option value="5-15">5 - 15 EVs</option>
                        <option value="16-50">16 - 50 EVs</option>
                        <option value="51-200">51 - 200 EVs</option>
                        <option value="200+">200+ EVs</option>
                      </select>
                      {errors.fleetSize && (
                        <span className="text-[10px] text-red-400 font-bold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" /> {errors.fleetSize}
                        </span>
                      )}
                    </div>

                    {/* Message text area */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-350 tracking-wide uppercase">Message / Requirements</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="4"
                        placeholder="Tell us about your logistics SLAs, warehousing locations, or cargo payload specs..."
                        className={`w-full bg-slate-900 border text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-brand-green transition resize-none ${
                          errors.message ? "border-red-500/80" : "border-slate-800"
                        }`}
                      />
                      {errors.message && (
                        <span className="text-[10px] text-red-400 font-bold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" /> {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green/95 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-green/25 hover:shadow-brand-green/45 transition duration-300 disabled:opacity-70 disabled:cursor-not-allowed group"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Request Consultation</span>
                          <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  // Success State
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6 py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-green/25 border-2 border-brand-green flex items-center justify-center mx-auto text-brand-green shadow-lg shadow-brand-green/20 animate-bounce">
                      <CheckCircle className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-black text-2xl text-white">Consultation Requested!</h3>
                      <p className="text-slate-450 text-sm max-w-sm mx-auto leading-relaxed font-medium">
                        Your specifications have been logged in Kadam OS. An enterprise solutions manager will call you within <span className="text-brand-green font-bold">2 hours</span>.
                      </p>
                    </div>

                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="inline-flex items-center gap-2 border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-350 hover:text-white px-5 py-2.5 rounded-xl transition text-xs font-bold uppercase tracking-wider"
                    >
                      <span>Submit another inquiry</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
