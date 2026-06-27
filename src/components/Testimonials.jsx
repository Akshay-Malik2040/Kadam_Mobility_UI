import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rajesh Mehta",
      role: "VP of Logistics",
      company: "QuickCart India",
      initials: "RM",
      gradient: "from-green-500 to-emerald-600",
      quote: "Kadam Mobility transformed our last-mile delivery economics. The transition was completely hands-off for us, and our operational costs fell by 35% in Noida within the first two months. Their telematics keeps our delivery timelines transparent."
    },
    {
      name: "Sneha Rao",
      role: "COO",
      company: "GreenFresh Groceries",
      initials: "SR",
      gradient: "from-emerald-400 to-teal-500",
      quote: "Maintaining cold chain integrity in Delhi's summer heat was always a struggle. Kadam's custom insulated EV cargo fleets and live IoT temperature alerts solved our spoilage issues completely. 99.9% SLA compliance!"
    },
    {
      name: "Vikramaditya Singh",
      role: "Director of Supply Chain",
      company: "Apex Cargo Networks",
      initials: "VS",
      gradient: "from-green-600 to-cyan-500",
      quote: "By leasing Kadam electric cargo vans, we bypassed green-zone entry limits entirely. Our distribution hubs operate 24/7 now, delivery speeds improved by 30%, and we are saving thousands of liters of fuel daily."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
      {/* Glow decorations */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-green/10 text-brand-green uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-brand-dark leading-tight">
            What Our Enterprise <span className="text-gradient">Partners Say</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative px-4 sm:px-8">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet inline-block w-2 h-2 rounded-full bg-slate-350 mx-1.5 cursor-pointer",
              bulletActiveClass: "swiper-pagination-bullet-active w-6"
            }}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            className="w-full pb-16"
          >
            {reviews.map((rev, idx) => (
              <SwiperSlide key={idx}>
                <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl shadow-slate-100 flex flex-col md:flex-row gap-8 items-start md:items-center relative">
                  
                  {/* Quote decoration */}
                  <Quote className="absolute top-6 right-8 w-16 h-16 text-slate-100 shrink-0 pointer-events-none" />

                  {/* Profile Initials Avatar */}
                  <div className="flex-shrink-0">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${rev.gradient} flex items-center justify-center font-display font-black text-2xl text-white shadow-md shadow-brand-green/10`}>
                      {rev.initials}
                    </div>
                  </div>

                  {/* Testimonial text and detail */}
                  <div className="space-y-4">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-450 stroke-yellow-450 text-yellow-400" />
                      ))}
                    </div>

                    <p className="text-slate-650 text-base sm:text-lg leading-relaxed font-medium italic">
                      "{rev.quote}"
                    </p>

                    <div>
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-brand-dark">
                        {rev.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-semibold tracking-wide uppercase mt-0.5">
                        {rev.role}, <span className="text-brand-green">{rev.company}</span>
                      </p>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 z-10 -ml-4 hidden sm:block">
            <button className="custom-prev w-10 h-10 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-brand-green transition focus:outline-none">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-0 z-10 -mr-4 hidden sm:block">
            <button className="custom-next w-10 h-10 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-brand-green transition focus:outline-none">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
