import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const LayananPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-4xl font-black text-foreground tracking-tight">Manajemen Layanan</h2>
        <p className="text-foreground/50 font-bold mt-1">Kelola daftar layanan dan harga laundry Anda.</p>
      </div>
      
      <Card className="border-none shadow-sm">
        <CardContent className="h-96 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <span className="text-4xl font-bold text-primary italic">!</span>
            </div>
            <h3 className="text-2xl font-black">Layanan (Segera Datang)</h3>
            <p className="text-foreground/50 font-medium max-w-sm mx-auto">
              Halaman manajemen layanan sedang dalam pengembangan. Anda akan segera dapat menambah, mengubah, dan menghapus layanan laundry.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
