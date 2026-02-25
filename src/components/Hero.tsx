import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="beranda" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-sky-400/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm tracking-wide">
              <Sparkles className="h-4 w-4" />
              <span>JASA LAUNDRY NOMOR 1 DI BOGOR</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-foreground leading-[1.1]">
              Pakaian Bersih, <br />
              <span className="text-primary italic">Tanpa Ribet!</span>
            </h1>
            
            <p className="text-lg text-foreground/60 max-w-lg leading-relaxed font-medium">
              Kami memberikan pelayanan cuci-setrika premium dengan jaminan kebersihan, 
              keharuman tahan lama, dan ketepatan waktu untuk gaya hidup modern Anda.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="btn-primary flex items-center justify-center space-x-2">
                <span>Pesan Sekarang</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="btn-secondary">
                Lihat Harga Layanan
              </button>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="text-primary h-5 w-5" />
                <span className="font-bold text-foreground/80">Dijamin Bersih</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="text-primary h-5 w-5" />
                <span className="font-bold text-foreground/80">Antar Jemput</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 bg-gray-100 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1545173153-93d25ca63da4?auto=format&fit=crop&q=80&w=2000" 
                alt="Laundry Premium" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Stats */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 z-20 glass p-6 rounded-2xl shadow-xl flex items-center space-x-4"
            >
              <div className="bg-primary/20 p-3 rounded-xl">
                <span className="text-2xl font-bold text-primary">100+</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-foreground">Pelanggan Puas</span>
                <span className="text-xs text-foreground/60">Setiap Harinya</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
