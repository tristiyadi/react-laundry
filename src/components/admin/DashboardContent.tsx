import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShoppingBag, Package, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  { title: 'Total Members', value: '128', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
  { title: 'New Orders', value: '42', icon: ShoppingBag, color: 'text-sky-500', bg: 'bg-sky-50' },
  { title: 'Processing', value: '18', icon: Clock, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { title: 'Completed', value: '86', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
];

export const DashboardContent = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-black text-foreground">Overview</h2>
        <p className="text-foreground/50 font-medium">Ringkasan performa  Laundry hari ini.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-foreground/40 mb-1">{stat.title}</p>
                    <h3 className="text-3xl font-black text-foreground">{stat.value}</h3>
                  </div>
                  <div className={`${stat.bg} p-4 rounded-2xl`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none">
          <CardHeader>
            <CardTitle>Transaksi Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {String.fromCharCode(64 + item)}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Customer {item}</p>
                      <p className="text-xs text-foreground/40 font-medium">Cuci Komplit • 5kg</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-primary">Rp 35.000</p>
                    <p className="text-[10px] uppercase font-bold text-blue-500">Processing</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-white">Layanan Terpopuler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8 pt-4">
              {[
                { name: 'Cuci Komplit', p: 75 },
                { name: 'Cuci Kering', p: 45 },
                { name: 'Setrika Saja', p: 30 },
                { name: 'Bedcover', p: 20 },
              ].map((service) => (
                <div key={service.name} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>{service.name}</span>
                    <span>{service.p}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${service.p}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
