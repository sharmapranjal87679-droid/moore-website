import { motion } from 'motion/react';
import { Phone, MessageCircle, MapPin, Clock, Send, ShieldCheck, Award, Heart } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../constants';
import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    emergency: 'No',
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Request received! A Moore & More specialist will contact you shortly.");
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-navy py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-bl-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter leading-none mb-6">Expert Service Is One Call Away</h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed">We respond within 1 hour during business hours. Available 24/7 for urgent emergencies.</p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Left Side: Info */}
            <div className="lg:w-1/3">
              <div className="space-y-12">
                <div>
                  <h2 className="text-3xl font-display font-extrabold text-navy mb-10 tracking-tight">Direct Support</h2>
                  <div className="space-y-8">
                    <div className="group">
                       <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="flex items-center gap-6 bg-light-gray p-10 rounded-2xl border border-transparent group-hover:border-orange/20 transition-all shadow-sm">
                          <div className="bg-orange text-white p-5 rounded-lg shadow-lg shadow-orange/20">
                             <Phone size={36} />
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Emergency Hotline</div>
                            <div className="text-2xl font-display font-extrabold text-navy leading-none tracking-tight">{COMPANY_INFO.phone}</div>
                          </div>
                       </a>
                    </div>

                    <div className="group">
                       <a href="https://wa.me/15124455212" className="flex items-center gap-6 bg-light-gray p-10 rounded-2xl border border-transparent group-hover:border-[#25D366]/20 transition-all shadow-sm">
                          <div className="bg-[#25D366] text-white p-5 rounded-lg shadow-lg shadow-[#25D366]/20">
                             <MessageCircle size={36} />
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">WhatsApp Support</div>
                            <div className="text-2xl font-display font-extrabold text-navy leading-none tracking-tight">Chat Live Now</div>
                          </div>
                       </a>
                    </div>

                    <div className="flex items-start gap-5 px-6 py-4 text-gray-500 border-l-4 border-orange">
                      <MapPin className="text-orange shrink-0 mt-1" size={28} />
                      <div>
                        <div className="font-display font-bold text-navy text-lg">Austin, Texas, USA</div>
                        <p className="text-sm font-medium leading-relaxed">Serving all of Greater Austin and surrounding Central Texas communities since 1986.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-navy p-12 rounded-2xl text-white relative overflow-hidden shadow-2xl">
                  <h3 className="text-2xl font-display font-bold mb-10 border-b border-white/10 pb-4">
                    Business Hours
                  </h3>
                  <div className="space-y-6 text-sm font-bold uppercase tracking-widest">
                    <div className="flex justify-between text-white/50">
                      <span>Mon – Fri</span>
                      <span className="text-white">{COMPANY_INFO.hours.weekdays}</span>
                    </div>
                    <div className="flex justify-between text-white/50">
                      <span>Saturday</span>
                      <span className="text-white">{COMPANY_INFO.hours.saturday}</span>
                    </div>
                    <div className="pt-6 border-t border-white/10 flex justify-between">
                      <span className="text-orange">Sunday</span>
                      <span className="text-orange underline decoration-2 underline-offset-4">Emergency Only</span>
                    </div>
                  </div>
                  <div className="mt-12 text-center">
                    <div className="text-orange text-[10px] font-black uppercase tracking-[0.4em] italic opacity-80">FAMILY OPERATED SINCE '86</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-10 md:p-16 rounded-2xl shadow-2xl shadow-gray-200 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-orange opacity-[0.03] rounded-bl-full pointer-events-none"></div>
                
                <h2 className="text-4xl font-display font-black text-navy mb-4 tracking-tight leading-none">Request Fast Estimate</h2>
                <p className="text-xl text-gray-400 font-medium mb-12">Submit your details for a Comprehensive Plumbing Analysis®.</p>

                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Full Name *</label>
                      <input 
                        required
                        type="text" 
                        placeholder="e.g. John Moore" 
                        className="w-full bg-light-gray h-16 px-6 rounded border border-transparent focus:border-orange focus:bg-white transition-all outline-none font-bold text-navy"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Primary Phone *</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="(512) --- ----" 
                        className="w-full bg-light-gray h-16 px-6 rounded border border-transparent focus:border-orange focus:bg-white transition-all outline-none font-bold text-navy"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Email Address *</label>
                      <input 
                        required
                        type="email" 
                        placeholder="name@email.com" 
                        className="w-full bg-light-gray h-16 px-6 rounded border border-transparent focus:border-orange focus:bg-white transition-all outline-none font-bold text-navy"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Project Type *</label>
                      <div className="relative">
                        <select 
                          required
                          className="w-full bg-light-gray h-16 px-6 rounded border border-transparent focus:border-orange focus:bg-white transition-all outline-none appearance-none cursor-pointer font-bold text-navy"
                          value={formData.service}
                          onChange={(e) => setFormData({...formData, service: e.target.value})}
                        >
                          <option value="">Select Category...</option>
                          {SERVICES.map(s => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                     <div className="space-y-3">
                        <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Preferred Schedule</label>
                        <input 
                          type="date" 
                          className="w-full bg-light-gray h-16 px-6 rounded border border-transparent focus:border-orange focus:bg-white transition-all outline-none font-bold text-navy"
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                      <div className="flex flex-col gap-4">
                         <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Emergency Escalation?</label>
                         <div className="flex bg-light-gray p-1.5 rounded w-full md:w-fit">
                            <button 
                              type="button"
                              onClick={() => setFormData({...formData, emergency: 'Yes'})}
                              className={`px-8 py-2.5 rounded font-black text-xs uppercase tracking-widest transition-all ${formData.emergency === 'Yes' ? 'bg-orange text-white shadow-lg' : 'text-gray-400'}`}
                            >
                              YES (Urgent)
                            </button>
                            <button 
                              type="button"
                              onClick={() => setFormData({...formData, emergency: 'No'})}
                              className={`px-8 py-2.5 rounded font-black text-xs uppercase tracking-widest transition-all ${formData.emergency === 'No' ? 'bg-navy text-white shadow-lg' : 'text-gray-400'}`}
                            >
                              Standard
                            </button>
                         </div>
                      </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-navy uppercase tracking-[0.2em]">Detailed Service Request</label>
                    <textarea 
                      rows={5}
                      placeholder="Please describe the issue or upgrade you are requesting..." 
                      className="w-full bg-light-gray p-6 rounded border border-transparent focus:border-orange focus:bg-white transition-all outline-none resize-none font-medium text-navy"
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-orange text-white py-6 rounded font-black uppercase tracking-[0.2em] text-sm shadow-2xl shadow-orange/30 hover:bg-[#EA580C] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-4 group"
                  >
                    Transmit Service Request <Send size={20} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                  
                  <div className="flex items-center justify-center gap-6 pt-4 text-gray-400 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                       <ShieldCheck size={14} className="text-orange" /> Licensed & Insured
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                       <Award size={14} className="text-orange" /> Master Techniques
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
