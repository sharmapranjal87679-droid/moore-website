import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight, Droplets, Thermometer, Wrench, Search, Settings, Filter, Pipette, Zap, Flame, Wind, Activity, ShieldAlert, Waves, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const SERVICE_GROUPS = [
  {
    category: "WATER HEATERS",
    services: [
      { id: 1, title: "Traditional Water Heaters", icon: Thermometer },
      { id: 2, title: "Tankless Water Heaters", icon: Zap },
      { id: 3, title: "Gas Water Heaters", icon: Flame },
      { id: 4, title: "Electric Water Heaters", icon: Zap },
      { id: 5, title: "Heat Pump Water Heaters", icon: Wind }
    ]
  },
  {
    category: "REPAIRS & MAINTENANCE",
    services: [
      { id: 6, title: "Drain Cleaning Services", icon: Droplets },
      { id: 7, title: "Plumbing Repairs", icon: Wrench },
      { id: 8, title: "Leaking Pipe Repair", icon: Droplets },
      { id: 9, title: "Faucets & Toilets", icon: Waves },
      { id: 10, title: "Gas & Water Lines", icon: Activity },
      { id: 11, title: "Garbage Disposals", icon: Settings },
      { id: 12, title: "Sump Pumps", icon: Waves }
    ]
  },
  {
    category: "ADVANCED SERVICES",
    services: [
      { id: 13, title: "Video Pipe Inspection", icon: Search },
      { id: 14, title: "Tree Root Infiltration", icon: ShieldAlert },
      { id: 15, title: "Sewer Repair & Replacement", icon: Settings },
      { id: 16, title: "Booster Pumps", icon: Activity },
      { id: 17, title: "Constant Pressure Systems", icon: Activity },
      { id: 18, title: "Whole-Home Repiping", icon: Pipette }
    ]
  },
  {
    category: "WATER QUALITY",
    services: [
      { id: 19, title: "Water Treatment & Testing", icon: Activity },
      { id: 20, title: "Leak Protection & Detection", icon: ShieldAlert },
      { id: 21, title: "Water Filtration Systems", icon: Filter },
      { id: 22, title: "Water Softeners", icon: Droplets }
    ]
  }
];

const ServiceCard = ({ title, Icon }: { title: string; Icon: any; key?: any }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl border border-gray-100 shadow-lg shadow-gray-200/50 hover:border-orange/30 transition-all group flex flex-col justify-between"
  >
    <div>
      <div className="w-14 h-14 bg-light-gray rounded-xl flex items-center justify-center text-orange mb-6 group-hover:bg-orange group-hover:text-white transition-colors duration-300">
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-bold text-navy mb-4">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-6">Professional {title.toLowerCase()} service for Austin residential and commercial properties.</p>
    </div>
    <Link to="/contact" className="bg-navy/5 text-navy font-bold text-xs py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-orange hover:text-white transition-colors uppercase tracking-widest">
      Get a Quote <ChevronRight size={14} />
    </Link>
  </motion.div>
);

export default function Services() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-navy text-white pt-24 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <motion.img 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 15, 
              ease: "linear" 
            }}
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 rounded-bl-full pointer-events-none z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-orange text-xs font-black uppercase tracking-[0.3em] mb-6 inline-block py-2 px-4 bg-orange/10 rounded backdrop-blur-sm border border-orange/20">Service Excellence</div>
            <h1 className="text-5xl md:text-8xl font-display font-extrabold mb-8 tracking-tighter leading-none">Our Complete Plumbing Solutions</h1>
            <p className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto font-medium leading-relaxed">Everything your Austin home or business needs — delivered with Master Plumber precision and family-owned care.</p>
          </motion.div>
        </div>
      </section>

      {/* Service Sections */}
      <div className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {SERVICE_GROUPS.map((group, idx) => (
            <section key={group.category} className={idx > 0 ? "mt-32" : ""}>
              <div className="flex items-center gap-6 mb-16">
                <h2 className="text-3xl font-display font-black text-navy tracking-tight">{group.category}</h2>
                <div className="flex-grow h-px bg-gray-100"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {group.services.map((service) => (
                  <ServiceCard key={service.id} title={service.title} Icon={service.icon} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="bg-navy py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8 tracking-tight">Need a Custom Solution?</h2>
          <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto font-medium">We offer comprehensive plumbing audits and specialized commercial services. Call us today to discuss your specific requirements.</p>
          <a href="tel:5124455212" className="bg-orange text-white px-10 py-5 rounded font-black uppercase tracking-widest text-sm shadow-2xl hover:scale-105 transition-transform inline-flex items-center justify-center gap-3">
             <Phone size={20} /> (512) 445-5212
          </a>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-orange)_0%,_transparent_70%)] opacity-5"></div>
      </section>
    </div>
  );
}
