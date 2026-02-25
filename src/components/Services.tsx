import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Wind, Layers, Tv, Check } from 'lucide-react';

const services = [
  {
    title: 'Cuci Komplit',
    description: 'Cuci bersih, keringkan, dan setrika rapi. Cocok untuk pakaian harian Anda.',
    price: '7.000',
    unit: 'kg',
    icon: Shirt,
    color: 'bg-blue-500',
  },
  {
    title: 'Cuci Kering',
    description: 'Cuci dan keringkan saja tanpa setrika. Praktis dan hemat waktu.',
    price: '5.000',
    unit: 'kg',
    icon: Wind,
    color: 'bg-sky-400',
  },
  {
    title: 'Setrika Saja',
    description: 'Hanya jasa setrika untuk pakaian Anda yang sudah dicuci sendiri.',
    price: '4.000',
    unit: 'kg',
    icon: Layers,
    color: 'bg-indigo-500',
  },
  {
    title: 'Cuci Bedcover',
    description: 'Cuci bedcover dan selimut ukuran besar dengan teknologi antialergi.',
    price: '25.000',
    unit: 'pcs',
    icon: Tv,
    color: 'bg-blue-600',
  },
];

export const Services = () => {
  return (
    <section id="layanan" className="py-24 bg-primary-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-black tracking-widest text-sm uppercase mb-4">Layanan Kami</h2>
          <p className="text-4xl md:text-5xl font-black text-foreground mb-6">Pilih Layanan Terbaik Untuk Anda</p>
          <div className="h-2 w-24 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[2rem] shadow-xl shadow-primary/5 border border-primary/5 flex flex-col items-center text-center group"
            >
              <div className={`${item.color} p-4 rounded-2xl text-white mb-6 transform group-hover:rotate-6 transition-transform shadow-lg`}>
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-black mb-4 text-foreground">{item.title}</h3>
              <p className="text-foreground/60 font-medium mb-8 flex-grow">{item.description}</p>
              
              <div className="w-full pt-6 border-t border-primary/10 flex flex-col items-center">
                <div className="flex items-baseline space-x-1 mb-6">
                  <span className="text-sm font-bold text-foreground/40 text-left">Mulai</span>
                  <span className="text-3xl font-black text-primary">Rp {item.price}</span>
                  <span className="text-sm font-bold text-foreground/40">/{item.unit}</span>
                </div>
                <button className="w-full py-4 rounded-2xl bg-primary/10 text-primary font-bold hover:bg-primary hover:text-white transition-all">
                  Pesan Jasa
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
