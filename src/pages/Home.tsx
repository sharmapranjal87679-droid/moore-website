import { motion } from 'motion/react';
import { Phone, CheckCircle2, ChevronRight, Star, ShieldCheck, Clock, Award, MapPin } from 'lucide-react';
import { COMPANY_INFO, SERVICES, TESTIMONIALS, FAQS } from '../constants';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const StatItem = ({ label, value }: { label: string; value: string }) => (
  <div className="text-center group">
    <div className="text-4xl md:text-5xl font-display font-extrabold text-orange mb-2 group-hover:scale-110 transition-transform duration-300">{value}</div>
    <div className="text-white/60 font-medium uppercase tracking-widest text-xs">{label}</div>
  </div>
);

const Accordion = ({ q, a }: { q: string; a: string; key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left hover:text-orange transition-colors"
      >
        <span className="text-lg font-bold text-navy">{q}</span>
        <ChevronRight className={`transition-transform duration-300 ${isOpen ? 'rotate-90 text-orange' : 'text-gray-400'}`} />
      </button>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 text-gray-600 leading-relaxed"
        >
          {a}
        </motion.div>
      )}
    </div>
  );
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-stretch bg-navy overflow-hidden">
        <div className="w-full lg:w-3/5 bg-navy text-white p-8 md:p-20 flex flex-col justify-center relative z-20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-bl-full pointer-events-none"></div>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center bg-orange/10 border border-orange/40 px-4 py-1.5 rounded-full text-orange text-[10px] font-bold tracking-[0.2em] uppercase">
              <span className="w-2 h-2 bg-orange rounded-full mr-2 animate-pulse"></span> 
              Austin's Most Trusted Since 1986
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.05] mb-8 tracking-tighter">
              Austin's Most Trusted Plumbers — <span className="text-orange">Serving Since 1986</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-xl leading-relaxed font-medium">
              Fast, Reliable & Affordable Plumbing Services for Homes & Businesses. 38+ Years of family-owned excellence. Available 24/7 for emergencies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="bg-orange hover:bg-[#EA580C] text-white px-8 py-5 rounded font-extrabold shadow-xl flex flex-col items-start transition-all transform hover:scale-105"
              >
                <span className="text-[10px] uppercase opacity-80 tracking-widest leading-none mb-1">Emergency Hotline</span>
                <span className="text-xl md:text-2xl text-nowrap leading-none">(512) 445-5212</span>
              </a>
              <Link 
                to="/contact"
                className="border-2 border-white/20 text-white px-10 py-5 rounded font-bold hover:bg-white/10 transition-all uppercase tracking-widest text-sm flex items-center justify-center"
              >
                Schedule Service
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-white/10 max-w-2xl">
              <div className="text-left">
                <div className="text-3xl font-extrabold text-orange">38+</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Years Experience</div>
              </div>
              <div className="text-left">
                <div className="text-3xl font-extrabold text-orange">5K+</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Happy Clients</div>
              </div>
              <div className="text-left">
                <div className="text-3xl font-extrabold text-orange">50+</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Services Offered</div>
              </div>
              <div className="text-left">
                <div className="text-3xl font-extrabold text-orange">24/7</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Always Available</div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hidden lg:flex lg:w-2/5 relative items-center justify-center bg-gray-100 overflow-hidden">
           <div className="absolute inset-0 bg-navy/20 z-10"></div>
           <motion.img 
             initial={{ scale: 1.2 }}
             animate={{ 
               scale: 1,
               y: [0, -15, 0],
             }}
             transition={{ 
               scale: { duration: 1.5, ease: "easeOut" },
               y: { repeat: Infinity, duration: 6, ease: "easeInOut" }
             }}
             src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1024"
             alt="Luxury Bathroom Plumbing"
             className="w-full h-full object-cover grayscale-[20%]"
             referrerPolicy="no-referrer"
           />
           
           <motion.div 
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.8, duration: 0.8 }}
             className="absolute bottom-12 right-12 z-20 bg-white p-8 shadow-2xl rounded-xl border-l-[10px] border-orange max-w-sm"
           >
              <div className="flex text-orange mb-3">
                 {[1,2,3,4,5].map(s => <Star key={s} size={20} fill="currentColor" />)}
              </div>
              <p className="text-sm italic text-navy leading-relaxed font-medium mb-6">
                "Moore & More Plumbing fixed our slab leak quickly and professionally. They've been our go-to plumber for 10 years."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-navy text-sm">JM</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">James M., Austin TX</div>
              </div>
           </motion.div>

           <motion.div 
              initial={{ opacity: 0, y: -20, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute top-16 left-12 z-20 bg-orange text-white px-6 py-3 rounded shadow-2xl font-display font-extrabold text-sm tracking-[0.2em] uppercase"
           >
              Master Plumbers
           </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-light-gray h-auto lg:h-[120px] border-y border-gray-200 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 lg:py-0">
          <div className="flex flex-wrap lg:flex-row justify-around gap-8 md:gap-12">
            {[
              { icon: "🛡️", text: "Licensed & Insured" },
              { icon: "🏠", text: "Family Owned since 1986" },
              { icon: "⚡", text: "24/7 Emergency Service" },
              { icon: "✅", text: "100% Guaranteed" }
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-4 text-navy">
                <div className="bg-white p-3 rounded shadow-md text-xl">{badge.icon}</div>
                <div className="text-[11px] font-bold uppercase tracking-[0.15em]">{badge.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
             <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-display font-extrabold text-navy mb-6 tracking-tight leading-none">
                  Complete Plumbing Solutions for <span className="text-orange underline decoration-4 underline-offset-8">Austin</span>
                </h2>
                <p className="text-xl text-gray-500 font-medium leading-relaxed">
                  From critical emergency repairs to high-end residential upgrades, our master plumbers deliver precision engineering for every job.
                </p>
             </div>
             <Link to="/services" className="bg-navy text-white px-8 py-4 rounded font-extrabold uppercase tracking-widest text-xs hover:bg-orange transition-all shadow-xl active:scale-95">
               View All Services
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/40 hover:border-orange/20 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange/5 rounded-bl-full flex items-center justify-center p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-4 h-4 bg-orange rounded-full animate-ping"></div>
                </div>
                
                <div className="w-16 h-16 bg-light-gray rounded-2xl flex items-center justify-center text-orange mb-10 group-hover:bg-orange group-hover:text-white transition-all duration-500 shadow-inner">
                   <CheckCircle2 size={32} />
                </div>
                
                <h3 className="text-2xl font-display font-extrabold text-navy mb-5 tracking-tight">{service.title}</h3>
                <p className="text-gray-500 mb-10 font-medium leading-relaxed text-sm flex-grow">{service.description}</p>
                
                <Link to="/services" className="inline-flex items-center text-navy font-black text-xs uppercase tracking-[0.2em] group-hover:text-orange transition-colors">
                  Service Details <ChevronRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl text-left">
              <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-6 tracking-tight leading-none">Why Austin Trusts Moore & More Plumbing</h2>
              <p className="text-xl text-white/50 font-medium">For over 38 years, our family has been the Gold Standard for plumbing in Central Texas.</p>
            </div>
            <Link to="/about" className="text-orange font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all pb-2 border-b-2 border-orange">
              Learn Our History <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "38+ Years Experience", desc: "Family-owned since 1986, we've built our reputation on quality and trust." },
              { icon: Clock, title: "Fast Emergency Response", desc: "Plumbing emergencies don't wait. Neither do we. Available 24-hours." },
              { icon: CheckCircle2, title: "Upfront Pricing", desc: "No surprises, no hidden fees. Honest estimates before any work begins." },
              { icon: ShieldCheck, title: "Licensed & Fully Insured", desc: "State-licensed, background-checked plumbers for your peace of mind." },
            ].map((card, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 p-10 rounded-[2rem] hover:bg-white/10 transition-all border border-white/10 group"
              >
                <div className="text-orange mb-8 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                  <card.icon size={56} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{card.title}</h3>
                <p className="text-white/40 leading-relaxed font-medium">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Divider Style */}
      <section className="bg-navy overflow-hidden">
         <div className="max-w-7xl mx-auto border-t border-white/10"></div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-navy mb-6 tracking-tight">What Our Austin Customers Say</h2>
            <div className="flex justify-center gap-1 mb-8">
              {[1, 2, 3, 4, 5].map(s => <Star key={s} size={24} className="fill-orange text-orange" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((review, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 italic relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 text-black opacity-[0.03] font-display text-9xl">"</div>
                <p className="text-gray-700 text-lg leading-relaxed mb-8 relative z-10 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                  <div className="w-12 h-12 bg-orange/10 rounded-full flex items-center justify-center text-orange font-bold font-display">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-navy">{review.name}</div>
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">{review.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-16">
             <Link to="/testimonials" className="text-orange font-bold underline hover:no-underline">Read More Reviews</Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-extrabold text-navy tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <Accordion key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-6">Ready to Fix Your Plumbing Problem Today?</h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">Call Austin's most trusted family plumber. We've been solving Austin's plumbing problems since 1986.</p>
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-4 bg-orange hover:bg-orange/90 text-white px-10 py-6 rounded-full font-bold text-2xl shadow-2xl transition-all hover:scale-105 active:scale-95"
            >
              <Phone size={32} /> Call (512) 445-5212 Now
            </a>
          </motion.div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-orange)_0%,_transparent_70%)] opacity-10 pointer-events-none"></div>
      </section>
    </div>
  );
}
