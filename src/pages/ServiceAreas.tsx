import { motion } from 'motion/react';
import { MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export default function ServiceAreas() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-navy py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-bl-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="text-orange text-xs font-black uppercase tracking-[0.3em] mb-6 inline-block py-2 px-4 bg-orange/10 rounded">Central Texas Coverage</div>
            <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter leading-none mb-6">Expert Service, Dispatched Statewide</h1>
            <p className="text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">We bring precision engineering to every corner of Greater Austin.</p>
          </motion.div>
        </div>
      </section>

      {/* Map & Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="bg-light-gray rounded-2xl p-4 shadow-inner relative overflow-hidden h-[600px] border border-gray-100"
              >
                <motion.img 
                   animate={{ 
                     scale: [1, 1.05, 1],
                   }}
                   transition={{ 
                     repeat: Infinity, 
                     duration: 10, 
                     ease: "linear" 
                   }}
                   src="https://images.unsplash.com/photo-1531390844884-f93d7e1fd1bf?auto=format&fit=crop&q=80&w=1024" 
                   alt="Austin Cityscape"
                   className="w-full h-full object-cover rounded-xl grayscale opacity-30"
                   referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <motion.div 
                     initial={{ y: 20, opacity: 0 }}
                     whileInView={{ y: 0, opacity: 1 }}
                     transition={{ delay: 0.3 }}
                     className="bg-navy p-10 rounded-2xl shadow-2xl border border-white/20 text-center relative z-20"
                   >
                      <MapPin className="text-orange mx-auto mb-4" size={48} />
                      <div className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.4em] mb-2">Central Operations</div>
                      <div className="text-white text-3xl font-display font-black leading-none">AUSTIN, TX</div>
                   </motion.div>
                   <div className="absolute inset-0 bg-navy/10"></div>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="text-orange text-xs font-black uppercase tracking-[0.2em] mb-4">Precision Logistics</div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-navy mb-12 tracking-tight leading-none">Select Your Region</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMPANY_INFO.areas.map((area, i) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/40 hover:border-orange/30 transition-all group"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 bg-light-gray rounded flex items-center justify-center text-orange group-hover:bg-orange group-hover:text-white transition-colors">
                        <CheckCircle2 size={20} />
                      </div>
                      <span className="font-display font-extrabold text-2xl text-navy tracking-tight leading-none">{area}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-6 border-t border-gray-50 pt-4">Service Guaranteed</p>
                    <button className="text-navy font-black text-[10px] uppercase tracking-widest flex items-center gap-2 group-hover:text-orange transition-colors">
                      Locate Technician <ChevronRight size={14} className="transform group-hover:translate-x-2 transition-transform" />
                    </button>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 bg-navy p-12 rounded-2xl text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange/5 rounded-bl-full pointer-events-none"></div>
                <h3 className="text-3xl font-display font-extrabold mb-4 tracking-tight">Expanded Coverage?</h3>
                <p className="mb-10 text-white/50 font-medium text-lg leading-relaxed">We constantly update our dispatch zones. If your city isn't listed, our Logistics Team may still be able to reach you.</p>
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="bg-orange text-white px-8 py-4 rounded font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 w-full sm:w-fit hover:bg-[#EA580C] hover:scale-105 transition-all">
                  Request Dispatch Inquiry <MapPin size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
