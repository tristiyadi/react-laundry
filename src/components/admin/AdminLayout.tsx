import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  ChevronRight,
  User as UserIcon,
  Globe,
  WashingMachine,
  Bell
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { DashboardContent } from './DashboardContent';
import { UserPage } from '@/pages/admin/UserPage';
import { LayananPage } from '@/pages/admin/LayananPage';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { id: 'dashboard', title: 'Dashboard', icon: LayoutDashboard, component: 'DashboardContent' },
  { id: 'users', title: 'User Management', icon: Users, component: 'UserList' },
  { id: 'transactions', title: 'Transactions', icon: ShoppingBag, component: 'TransactionList' },
  { id: 'services', title: 'Services', icon: WashingMachine, component: 'ServiceList' },
  { id: 'settings', title: 'Settings', icon: Settings, component: 'Settings' },
];

export const AdminLayout = () => {
  const { 
    user, 
    tabs, 
    activeTabId, 
    isSidebarOpen, 
    setSidebarOpen, 
    addTab, 
    removeTab, 
    setActiveTab, 
    logout 
  } = useAppStore();
  
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const renderActiveTab = () => {
    const activeTab = tabs.find(t => t.id === activeTabId);
    if (!activeTab) return <DashboardContent />;

    switch (activeTab.component) {
      case 'DashboardContent': return <DashboardContent />;
      // Future components:
      case 'UserList': return <UserPage />;
      case 'TransactionList': return <div className="p-8 font-bold text-2xl">Transactions (Soon)</div>;
      case 'ServiceList': return <LayananPage />;
      case 'Settings': return <div className="p-8 font-bold text-2xl">Settings (Soon)</div>;
      default: return <DashboardContent />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-white border-r border-gray-100 flex flex-col relative z-30"
      >
        <div className="p-6 flex items-center h-20">
          <Link to="/" className="flex items-center space-x-3 overflow-hidden">
            <div className="bg-primary p-2 rounded-xl shrink-0 group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-primary/30">
              <WashingMachine className="h-6 w-6 text-white" />
            </div>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg font-black tracking-tight text-foreground whitespace-nowrap"
              >
                 <span className="text-primary tracking-widest font-black">LAUNDRY</span>
              </motion.span>
            )}
          </Link>
        </div>

        <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto scrollbar-hide">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => addTab(item)}
              className={cn(
                "w-full flex items-center px-4 py-3 rounded-xl transition-all group relative",
                activeTabId === item.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-foreground/50 hover:bg-primary/5 hover:text-primary"
              )}
            >
              <item.icon className={cn("h-5 w-5 shrink-0", activeTabId === item.id ? "text-white" : "group-hover:text-primary")} />
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-4 font-bold text-sm whitespace-nowrap"
                >
                  {item.title}
                </motion.span>
              )}
              {activeTabId === item.id && isSidebarOpen && (
                <ChevronRight className="h-4 w-4 ml-auto" />
              )}
              
              {!isSidebarOpen && (
                <div className="absolute left-full ml-4 px-3 py-2 bg-foreground text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                  {item.title}
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-gray-50 space-y-2">
          <Link
            to="/"
            className={cn(
              "w-full flex items-center px-4 py-3 rounded-xl text-foreground/50 hover:bg-sky-50 hover:text-sky-600 transition-all",
              !isSidebarOpen && "justify-center"
            )}
          >
            <Globe className="h-5 w-5 shrink-0" />
            {isSidebarOpen && <span className="ml-4 font-bold text-sm">View Website</span>}
          </Link>
          <button
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all",
              !isSidebarOpen && "justify-center"
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {isSidebarOpen && <span className="ml-4 font-bold text-sm">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-50 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="rounded-xl border-gray-100 border hover:bg-gray-50"
            >
              {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            
            <div className="h-8 w-[1px] bg-gray-100 mx-2" />
            
            {/* Tabs */}
            <div className="flex space-x-2 overflow-x-auto scrollbar-hide max-w-2xl px-2">
              {tabs.map((tab) => (
                <div
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center h-10 px-4 rounded-xl cursor-pointer transition-all whitespace-nowrap group",
                    activeTabId === tab.id 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "bg-gray-50 text-foreground/40 hover:bg-gray-100 border border-transparent"
                  )}
                >
                  <span className="text-xs font-bold">{tab.title}</span>
                  {tab.id !== 'dashboard' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeTab(tab.id);
                      }}
                      className="ml-2 h-4 w-4 flex items-center justify-center rounded-full hover:bg-primary/20 text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-foreground/50" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </Button>
            
            <div className="flex items-center space-x-3 pl-4 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-foreground">{user?.name}</p>
                <p className="text-[10px] font-bold text-primary uppercase tracking-tighter">{user?.role}</p>
              </div>
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                <UserIcon className="h-5 w-5 text-primary" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderActiveTab()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
