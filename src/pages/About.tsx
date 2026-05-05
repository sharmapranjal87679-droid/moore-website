import { motion } from 'motion/react';
import { Award, ShieldCheck, Users, CheckCircle2, Star } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-navy py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-bl-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="text-orange text-xs font-black uppercase tracking-[0.3em] mb-6 inline-block py-2 px-4 bg-orange/10 rounded">Established 1986</div>
            <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter leading-none mb-4">Our Austin Heritage</h1>
            <p className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto font-medium leading-relaxed">Treating every customer like family for over 38 years.</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="lg:w-1/2 relative group">
               <div className="absolute -top-12 -left-12 w-48 h-48 bg-orange opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
               <motion.div
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.8 }}
                 className="relative z-10"
               >
                 <motion.img 
                   animate={{ 
                     y: [0, -10, 0],
                   }}
                   transition={{ 
                     repeat: Infinity, 
                     duration: 5, 
                     ease: "easeInOut" 
                   }}
                   src="https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=1024" 
                   alt="Master Plumber Craftsmanship" 
                   className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/5] border-8 border-white group-hover:rotate-1 transition-transform duration-700"
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute -bottom-8 -right-8 z-20 bg-orange text-white p-6 rounded shadow-2xl font-display font-extrabold text-lg flex flex-col items-center">
                    <span className="text-4xl">38</span>
                    <span className="text-[10px] uppercase tracking-widest leading-none mt-1 text-center">Years in Austin</span>
                 </div>
               </motion.div>
            </div>
            <div className="lg:w-1/2">
              <div className="text-orange text-xs font-black uppercase tracking-[0.2em] mb-6">Our Legacy & Mission</div>
              <h2 className="text-4xl md:text-6xl font-display font-extrabold text-navy mb-10 leading-none tracking-tight">The Moore & More Plumbing Story</h2>
              <div className="space-y-8 text-xl text-gray-500 font-medium leading-relaxed">
                <p>
                  Moore & More Plumbing, LLC has been the backbone of Austin's plumbing infrastructure since 1986. What began as a humble family operation in South Austin has evolved into a symbol of reliability and master-level craftsmanship.
                </p>
                <p>
                  For nearly four decades, we've adhered to a singular principle: Treat every home as if it were our own. This commitment to integrity has allowed us to serve thousands of Austin neighbors, from downtown historic renovations to suburban commercial developments.
                </p>
                <p>
                  Today, as a second-generation family business, we combine traditional values with cutting-edge technology to provide the most efficient plumbing solutions in Central Texas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-light-gray relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <div className="text-orange text-xs font-black uppercase tracking-[0.2em] mb-4">Core Principles</div>
              <h2 className="text-4xl md:text-6xl font-display font-extrabold text-navy leading-none tracking-tight">Values That Define Us</h2>
            </div>
            <div className="text-gray-400 font-display font-black text-8xl opacity-10 leading-none hidden xl:block">INTEGRAL</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: "Absolute Integrity", 
                desc: "We operate with total transparency. You'll receive clear estimates and honest advice, always. No hidden fees, no unnecessary repairs.",
                icon: ShieldCheck
              },
              { 
                title: "Master Quality", 
                desc: "We don't do 'quick fixes.' Every solution is engineered for longevity using premium materials and master-level techniques.",
                icon: Award
              },
              { 
                title: "Community Roots", 
                desc: "Austin is our home. We are deeply invested in the growth and well-being of the city that has trusted us for 38 years.",
                icon: Users
              }
            ].map((value, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-16 rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all border border-gray-50 flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-light-gray rounded-2xl flex items-center justify-center text-orange mb-10 group-hover:bg-orange group-hover:text-white transition-all duration-500 shadow-inner">
                  <value.icon size={48} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-display font-extrabold text-navy mb-6 tracking-tight">{value.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Achievements */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Years Experience", value: "38+" },
              { label: "Ownership", value: "Family Owned" },
              { label: "Credentials", value: "Licensed & Insured" },
              { label: "Community", value: "Thousands of Fans" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-display font-extrabold text-orange mb-2 uppercase">{stat.value}</div>
                <div className="text-white/40 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
