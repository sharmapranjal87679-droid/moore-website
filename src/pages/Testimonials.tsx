import { motion } from 'motion/react';
import { Star, MessageSquareQuote } from 'lucide-react';

const REVIEWS = [
  { name: "James M.", location: "Austin, TX", text: "Moore & More Plumbing fixed our slab leak quickly and professionally. They've been our go-to plumber for 10 years. Honest pricing and outstanding service every time.", rating: 5, date: "2 months ago", service: "Slab Leak Repair" },
  { name: "Sarah K.", location: "Buda, TX", text: "Called them for an emergency pipe burst at midnight. They arrived within the hour. Incredibly professional and fair pricing. Cannot recommend them enough!", rating: 5, date: "1 month ago", service: "Emergency Pipe Repair" },
  { name: "David R.", location: "Cedar Park, TX", text: "Had them replace our entire water heater system. Came on time, explained everything clearly, and cleaned up perfectly. True professionals.", rating: 5, date: "3 weeks ago", service: "Water Heater Installation" },
  { name: "Emily T.", location: "Austin, TX", text: "Family-owned businesses like Moore & More are rare. Honest, reliable, and genuinely care about doing the job right. Five stars without hesitation.", rating: 5, date: "4 days ago", service: "General Inspection" },
  { name: "Robert G.", location: "Kyle, TX", text: "Great experience with their drain cleaning service. They used a camera to show me the blockage and cleared it quickly. Price was exactly what was quoted.", rating: 5, date: "2 weeks ago", service: "Drain Cleaning" },
  { name: "Linda H.", location: "Round Rock, TX", text: "Professionals from start to finish. We had a recurring issue that other plumbers couldn't solve. Moore & More found the root cause in 20 minutes.", rating: 5, date: "5 months ago", service: "Sewer Line Repair" },
  { name: "Mark P.", location: "Georgetown, TX", text: "Their preventative maintenance plan is worth every penny. Saved us from a major basement flood during the last big storm. Excellent team.", rating: 5, date: "6 months ago", service: "Sump Pump Maintenance" },
  { name: "Jessica W.", location: "San Marcos, TX", text: "Hands down the best plumbers in Central Texas. Punctual, polite, and very knowledgeable. They explain everything so you know exactly what you are paying for.", rating: 5, date: "1 year ago", service: "Faucet & Sink Upgrade" }
];

export default function Testimonials() {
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
            <div className="text-orange text-xs font-black uppercase tracking-[0.3em] mb-6 inline-block py-2 px-4 bg-orange/10 rounded">Client Feedback</div>
            <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter leading-none mb-10">The Austin Standard of Service</h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
               <div className="flex items-center gap-5">
                  <div className="text-6xl font-display font-black text-orange tabular-nums">4.9</div>
                  <div className="text-left">
                     <div className="flex text-orange mb-2">
                        {[1,2,3,4,5].map(s => <Star key={s} size={20} fill="currentColor" />)}
                     </div>
                     <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] leading-none">Verified Performance Rating</div>
                  </div>
               </div>
               <div className="h-16 w-px bg-white/10 hidden md:block"></div>
               <div className="flex items-center gap-4 text-white/50 grayscale hover:grayscale-0 transition-all cursor-default">
                  <span className="font-display font-black text-2xl tracking-tighter">Google</span>
                  <span className="h-6 w-px bg-white/20"></span>
                  <span className="text-xs font-bold uppercase tracking-widest leading-none">Reviews Selection</span>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-32 bg-light-gray relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="break-inside-avoid bg-white p-10 rounded-2xl shadow-xl shadow-gray-200 border border-gray-50 hover:border-orange/20 transition-all duration-500 overflow-hidden relative group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange/5 rounded-bl-full flex items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Star size={16} fill="currentColor" className="text-orange" />
                </div>

                <div className="flex justify-between items-start mb-8">
                  <div className="flex text-orange gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} size={18} fill="currentColor" />)}
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{review.date}</span>
                </div>
                
                <div className="relative mb-10">
                   <p className="text-gray-500 leading-relaxed text-lg font-medium italic relative z-10 italic">"{review.text}"</p>
                </div>

                <div className="flex items-center gap-5 border-t border-gray-100 pt-8 mt-4">
                  <div className="w-14 h-14 bg-navy text-white flex items-center justify-center rounded-lg font-display font-black text-xl shadow-lg transform group-hover:-rotate-6 transition-transform">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-navy text-lg leading-tight mb-1">{review.name}</div>
                    <div className="flex items-center gap-3">
                       <span className="text-[10px] text-orange font-black uppercase tracking-widest">{review.service}</span>
                       <span className="h-3 w-px bg-gray-200"></span>
                       <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">{review.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-24 text-center">
            <button className="bg-navy text-white px-12 py-5 rounded font-black uppercase tracking-[0.2em] text-xs shadow-2xl hover:bg-orange hover:scale-105 active:scale-95 transition-all">
              Request Service Experience
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
