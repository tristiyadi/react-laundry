import React from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Phone, Users, Globe, LogOut } from 'lucide-react';

import AdminLogin from './pages/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { AuthGuard } from './components/auth/AuthGuard';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      
      {/* Why Choose Us */}
      <section id="tentang" className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-8">Memberi Makna Baru Pada <span className="text-primary tracking-tighter">Kebersihan</span></h2>
              <div className="space-y-6">
                {[
                  { t: 'Kualitas Premium', d: 'Menggunakan deterjen ramah lingkungan dan teknik pencucian modern.' },
                  { t: 'Selesai Tepat Waktu', d: 'Komitmen kami adalah pakaian Anda selesai sesuai jadwal yang disepakati.' },
                  { t: 'Layanan Antar Jemput', d: 'Duduk manis di rumah, kami yang jemput dan antar kembali cucian Anda.' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex space-x-4"
                  >
                    <div className="h-2 w-2 bg-primary rounded-full mt-3 flex-shrink-0" />
                    <div>
                      <h4 className="text-xl font-bold text-foreground mb-1">{item.t}</h4>
                      <p className="text-foreground/60 font-medium">{item.d}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-square rounded-full border-[32px] border-primary/5 absolute inset-0 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80&w=1000" 
                alt="Tentang  Laundry" 
                className="w-full relative z-10 rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Wrapper */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/shattered.png')] opacity-10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-white text-4xl md:text-6xl font-black mb-8">Siap Buat Pakaian Anda <br /> Menjadi Seperti Baru?</h2>
          <p className="text-white/80 text-xl font-bold mb-12 max-w-2xl mx-auto">Bergabunglah dengan ratusan pelanggan setia  Laundry di Bogor hari ini.</p>
          <button className="bg-white text-primary px-12 py-5 rounded-full text-xl font-black shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center space-x-3 mx-auto">
            <Phone className="h-6 w-6" />
            <span>Hubungi WhatsApp Kami</span>
          </button>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/628123456789" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all group"
      >
        <Phone className="h-8 w-8" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-foreground px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Hubungi Admin (WhatsApp)
        </span>
      </a>
    </div>
  );
};

const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <HelmetProvider>
      <Router>
        <Helmet>
          <title> Laundry | Jasa Laundry Premium Bogor</title>
          <meta name="description" content="Layanan laundry cuci kering setrika terbaik di Bogor dengan antar jemput." />
        </Helmet>
        
        {/* Progress Bar */}
        <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-[60] origin-left" style={{ scaleX }} />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route element={<AuthGuard />}>
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/dashboard" element={<AdminLayout />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </HelmetProvider>
  );
};

export default App;
