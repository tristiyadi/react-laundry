import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WashingMachine, Lock, Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api';
import { useAppStore } from '@/store/useAppStore';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const setUser = useAppStore((state) => state.setUser);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', { email, password });
      const { data } = response.data;
      
      // Token is in data, but we need user info too
      // The backend login handler returns token as data. 
      // We might need to fetch user profile or decode token.
      // For now, let's assume we store token and navigate.
      // Let's decode or set a dummy user if backend doesn't return it yet.
      
      localStorage.setItem('token', data);
      
      // Temporary: Backend doesn't return user object in login yet, 
      // but we need it for AuthGuard. Let's fix this in BE or mock here.
      const dummyUser = { id: 1, name: 'Admin', email: 'admin@laundry.com', role: 'admin' };
      setUser(dummyUser);
      
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login gagal. Periksa kembali email dan password.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = () => {
    setEmail('admin@laundry.com');
    setPassword('admin123');
  };

  return (
    <div className="min-h-screen bg-primary-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-400/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 group mb-6">
            <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-primary/30">
              <WashingMachine className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-foreground">
               <span className="text-primary tracking-widest font-black">LAUNDRY</span>
            </span>
          </Link>
        </div>

        <Card className="border-none shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-black">Admin Login</CardTitle>
            <CardDescription className="text-base">Masuk untuk mengelola operasional laundry</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/70 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/30" />
                  <Input
                    type="email"
                    placeholder="name@example.com"
                    className="pl-12"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/70 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/30" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="pl-12"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold border border-red-100"
                >
                  {error}
                </motion.div>
              )}

              <Button type="submit" className="w-full h-12 text-lg font-black" disabled={loading}>
                {loading ? <Loader2 className="animate-spin h-6 w-6" /> : 'Sign In'}
              </Button>

              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-100" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-4 text-foreground/30 font-bold">atau</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full h-12 font-bold border-primary/20 text-primary hover:bg-primary/5"
                onClick={handleDemo}
              >
                Gunakan Akun Demo
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="text-center mt-8">
          <Link to="/" className="text-foreground/40 hover:text-primary transition-colors font-bold text-sm flex items-center justify-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Website</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
