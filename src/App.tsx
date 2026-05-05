import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, Menu, X, CheckCircle2, Star, ShieldCheck, Clock, Award, MapPin, ChevronDown, Facebook, Instagram, Linkedin, Send } from 'lucide-react';
import { COMPANY_INFO } from './constants';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import ServiceAreas from './pages/ServiceAreas';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';

import { ChatBot } from './components/ChatBot';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-navy text-white shadow-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-orange flex items-center justify-center rounded-lg shadow-lg transform group-hover:scale-110 transition-transform">
              <span className="text-2xl font-extrabold font-display">M</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-display font-extrabold tracking-tight uppercase">MOORE & MORE</span>
              <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-orange uppercase">PLUMBING, LLC</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6 text-xs font-bold uppercase tracking-widest">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`transition-colors py-2 border-b-2 ${
                    location.pathname === link.path ? 'text-orange border-orange' : 'hover:text-orange text-white/70 border-transparent'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="h-10 w-px bg-white/10 mx-2"></div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden lg:block">
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Emergency 24/7</div>
                <div className="text-lg font-extrabold text-orange leading-none">{COMPANY_INFO.phone}</div>
              </div>
              <Link
                to="/contact"
                className="bg-orange hover:bg-[#EA580C] text-white px-6 py-2.5 rounded font-bold text-xs uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Schedule Service
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-orange transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy border-t border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 rounded-md text-base font-medium hover:bg-white/5 hover:text-orange transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="px-3 py-4">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="w-full bg-orange text-white py-3 px-4 rounded-xl flex items-center justify-center font-bold gap-2 text-lg"
                >
                  <Phone size={20} /> Call Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex flex-col mb-6">
              <span className="text-2xl font-display font-extrabold tracking-tighter leading-none">MOORE & MORE</span>
              <span className="text-xs font-sans font-semibold tracking-widest text-orange">PLUMBING, LLC</span>
            </Link>
            <p className="text-white/60 text-sm mb-6 leading-relaxed">
              Austin's most trusted family plumbers since 1986. Providing reliable residential and commercial plumbing solutions with integrity and expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">Quick Links</h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><Link to="/about" className="hover:text-orange transition-colors">About Our Family</Link></li>
              <li><Link to="/services" className="hover:text-orange transition-colors">Our Services</Link></li>
              <li><Link to="/service-areas" className="hover:text-orange transition-colors">Service Areas</Link></li>
              <li><Link to="/testimonials" className="hover:text-orange transition-colors">Customer Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-orange transition-colors">Request Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">Services</h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><Link to="/services" className="hover:text-orange transition-colors">Water Heater Repair</Link></li>
              <li><Link to="/services" className="hover:text-orange transition-colors">Drain Cleaning</Link></li>
              <li><Link to="/services" className="hover:text-orange transition-colors">Leak Detection</Link></li>
              <li><Link to="/services" className="hover:text-orange transition-colors">Sewer Repair</Link></li>
              <li><Link to="/services" className="hover:text-orange transition-colors">Whole Home Repiping</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2 text-orange">24/7 Emergency Service</h4>
            <p className="text-white/70 text-sm mb-4">We are available around the clock for all your plumbing emergencies.</p>
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`} 
              className="text-2xl font-bold hover:text-orange transition-colors text-white block mb-6"
            >
              {COMPANY_INFO.phone}
            </a>
            <p className="text-xs text-white/40">Licensed & Insured. Serving Austin for 38+ Years.</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Moore & More Plumbing, LLC. All Rights Reserved.
          </p>
          <div className="flex gap-6">
             <Link to="#" className="text-white/40 text-xs hover:text-orange">Privacy Policy</Link>
             <Link to="#" className="text-white/40 text-xs hover:text-orange">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingCTAs = () => {
  return (
    <>
      <div className="fixed bottom-24 right-8 z-50 flex flex-col gap-4 hidden md:flex">
        <a
          href="https://wa.me/15124455212"
          target="_blank"
          rel="no-referrer"
          className="bg-[#25D366] text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group relative"
          title="WhatsApp Us"
        >
          <MessageCircle size={24} />
          <span className="absolute right-full mr-4 bg-white text-navy font-bold py-2 px-4 rounded-lg shadow-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-100">
            Chat on WhatsApp
          </span>
        </a>
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="bg-navy text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group relative animate-pulse"
          title="Call Now"
        >
          <Phone size={24} />
          <span className="absolute right-full mr-4 bg-navy text-white font-bold py-2 px-4 rounded-lg shadow-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Call (512) 445-5212
          </span>
        </a>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-[60] md:hidden flex border-t border-white/10">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex-1 bg-orange text-white py-4 flex items-center justify-center font-bold gap-2 text-sm"
        >
          <Phone size={18} /> CALL NOW
        </a>
        <a
          href="https://wa.me/15124455212"
          className="flex-1 bg-[#25D366] text-white py-4 flex items-center justify-center font-bold gap-2 text-sm"
        >
          <MessageCircle size={18} /> WHATSAPP
        </a>
      </div>
    </>
  );
};

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/service-areas" element={<ServiceAreas />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <FloatingCTAs />
        <ChatBot />
      </div>
    </Router>
  );
}
