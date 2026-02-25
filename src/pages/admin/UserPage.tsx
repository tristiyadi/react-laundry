import React, { useEffect, useState } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { 
  Plus, 
  Trash2, 
  Edit, 
  RotateCcw, 
  ShieldCheck, 
  User as UserIcon,
  Users,
  Mail,
  Calendar,
  Archive,
  X,
  Loader2
} from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { userService, User } from '@/services/user.service';
import { cn } from '@/lib/utils';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { motion, AnimatePresence } from 'framer-motion';

export const UserPage = () => {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState({ total: 0, active: 0, archived: 0 });
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer'
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await userService.getAll({ search, status: 'all' });
      setData(response.data.users);
      
      const total = response.data.meta.total;
      const active = response.data.users.filter(u => !isArchived(u)).length;
      const archived = response.data.users.filter(u => isArchived(u)).length;
      
      setStats({ total, active, archived });
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [search]);

  const isArchived = (u: any) => {
    if (!u.deleted_at) return false;
    if (typeof u.deleted_at === 'object') return u.deleted_at.Valid;
    return true;
  };

  const handleOpenModal = (user: User | null = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        email: user.email,
        password: '', // Don't show password on edit
        role: user.role
      });
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'customer'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (editingUser) {
        await userService.update(editingUser.id, {
          name: formData.name,
          email: formData.email,
          role: formData.role
        });
      } else {
        await userService.create(formData);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Save failed', error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleArchive = async (id: number) => {
    if (confirm('Arsipkan user ini?')) {
      await userService.archive(id);
      fetchData();
    }
  };

  const handleRestore = async (id: number) => {
    await userService.restore(id);
    fetchData();
  };

  const handleExport = (format: 'csv' | 'xlsx' | 'pdf') => {
    const exportData = data.map(u => ({
      ID: u.id,
      Nama: u.name,
      Email: u.email,
      Role: u.role,
      Status: isArchived(u) ? 'Terarsip' : 'Aktif',
      Dibuat: new Date(u.created_at).toLocaleDateString()
    }));

    if (format === 'xlsx' || format === 'csv') {
      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Users");
      XLSX.writeFile(wb, `Users_Export_${new Date().getTime()}.${format === 'xlsx' ? 'xlsx' : 'csv'}`);
    } else if (format === 'pdf') {
      const doc = new jsPDF();
      autoTable(doc, {
        head: [['ID', 'Nama', 'Email', 'Role', 'Status', 'Dibuat']],
        body: exportData.map(u => Object.values(u)),
      });
      doc.save(`Users_Export_${new Date().getTime()}.pdf`);
    }
  };

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: "User",
      cell: ({ row }) => (
        <div className="flex items-center space-x-3">
          <div className={cn(
            "h-10 w-10 rounded-xl flex items-center justify-center font-bold text-lg",
            isArchived(row.original) ? "bg-gray-100 text-gray-400" : "bg-primary/10 text-primary"
          )}>
            {row.original.name.charAt(0)}
          </div>
          <div>
            <div className={cn("font-black", isArchived(row.original) && "text-gray-400 font-bold")}>
              {row.original.name}
            </div>
            <div className="text-[10px] text-foreground/40 font-bold flex items-center space-x-1">
              <Mail className="h-3 w-3" />
              <span>{row.original.email}</span>
            </div>
          </div>
        </div>
      )
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => (
        <div className={cn(
          "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
          row.original.role === 'admin' 
            ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" 
            : "bg-sky-400/10 text-sky-500 border border-sky-400/20"
        )}>
          {row.original.role === 'admin' ? <ShieldCheck className="h-3 w-3 mr-1" /> : <UserIcon className="h-3 w-3 mr-1" />}
          {row.original.role}
        </div>
      )
    },
    {
      accessorKey: "created_at",
      header: "Bergabung",
      cell: ({ row }) => (
        <div className="flex items-center text-foreground/50 space-x-2">
          <Calendar className="h-3 w-3" />
          <span className="text-xs">{new Date(row.original.created_at).toLocaleDateString()}</span>
        </div>
      )
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <div className={cn(
          "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
          isArchived(row.original) 
            ? "bg-red-50 text-red-400 border border-red-100" 
            : "bg-emerald-50 text-emerald-500 border border-emerald-100"
        )}>
          {isArchived(row.original) ? "Archived" : "Active"}
        </div>
      )
    },
    {
      id: "actions",
      header: "Opsi",
      cell: ({ row }) => (
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-9 w-9 text-foreground/30 hover:text-primary"
            onClick={() => handleOpenModal(row.original)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          {isArchived(row.original) ? (
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 text-emerald-500 hover:bg-emerald-50"
              onClick={() => handleRestore(row.original.id)}
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          ) : (
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 text-red-400 hover:bg-red-50"
              onClick={() => handleArchive(row.original.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black text-foreground tracking-tight">User Management</h2>
          <p className="text-foreground/50 font-bold mt-1">Kelola akses administratif dan pelanggan laundry.</p>
        </div>
        <Button 
          className="h-14 px-8 rounded-2xl shadow-xl shadow-primary/20 space-x-3"
          onClick={() => handleOpenModal()}
        >
          <Plus className="h-5 w-5" />
          <span className="text-base font-black italic">Tambah User Baru</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Users', value: stats.total, icon: Users, color: 'text-primary' },
          { label: 'Aktif', value: stats.active, icon: ShieldCheck, color: 'text-emerald-500' },
          { label: 'Terarsip', value: stats.archived, icon: Archive, color: 'text-red-400' },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm overflow-hidden group">
            <CardContent className="p-0">
              <div className="flex items-center p-6 space-x-6">
                <div className={cn("p-4 rounded-2xl bg-gray-50 group-hover:bg-white group-hover:shadow-md transition-all duration-300", stat.color)}>
                  <stat.icon className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-xs font-black text-foreground/30 uppercase tracking-widest">{stat.label}</p>
                  <h3 className="text-3xl font-black text-foreground leading-none mt-1">{stat.value}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <DataTable 
        columns={columns} 
        data={data} 
        searchKey="Nama/Email"
        onSearch={setSearch}
        onExport={handleExport}
        loading={loading}
      />

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-black text-foreground">
                    {editingUser ? 'Edit User' : 'Tambah User Baru'}
                  </h3>
                  <p className="text-xs font-bold text-foreground/40">Isi informasi user dengan lengkap.</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)} className="rounded-xl">
                  <X />
                </Button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-foreground/40 ml-1">Nama Lengkap</label>
                    <Input 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="Contoh: Budi Santoso"
                      className="h-12 rounded-xl bg-gray-50 border-gray-100 focus:bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-foreground/40 ml-1">Email</label>
                    <Input 
                      required
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      placeholder="budi@example.com"
                      className="h-12 rounded-xl bg-gray-50 border-gray-100 focus:bg-white"
                    />
                  </div>
                  {!editingUser && (
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-foreground/40 ml-1">Password</label>
                      <Input 
                        required
                        type="password"
                        value={formData.password}
                        onChange={e => setFormData({...formData, password: e.target.value})}
                        placeholder="••••••••"
                        className="h-12 rounded-xl bg-gray-50 border-gray-100 focus:bg-white"
                      />
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-foreground/40 ml-1">Role</label>
                    <select
                      value={formData.role}
                      onChange={e => setFormData({...formData, role: e.target.value})}
                      className="w-full h-12 rounded-xl bg-gray-50 border border-gray-100 px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none bg-[url('https://www.svgrepo.com/show/445413/chevron-down.svg')] bg-[length:20px] bg-[right_16px_center] bg-no-repeat"
                    >
                      <option value="customer">Customer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 h-14 rounded-2xl font-black text-foreground/40"
                  >
                    Batal
                  </Button>
                  <Button 
                    disabled={formLoading}
                    className="flex-[2] h-14 rounded-2xl font-black shadow-lg shadow-primary/20 italic"
                  >
                    {formLoading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : 'Simpan Perubahan'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
