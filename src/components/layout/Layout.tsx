import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText, 
  PieChart, 
  Stethoscope, 
  Users, 
  History, 
  Calculator, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuthStore } from '../../store/authStore';

const sidebarItems = [
  { path: '/', name: 'Dashboard', icon: LayoutDashboard },
  { path: '/input-fee', name: 'Input Jasa Medis', icon: FileText },
  { path: '/recap', name: 'Rekap Jasa', icon: PieChart },
  { path: '/tariffs', name: 'Master Tarif', icon: Stethoscope },
  { path: '/doctors', name: 'Manajemen Dokter', icon: Users },
  { path: '/audit-log', name: 'Audit Log', icon: History },
  { path: '/simulation', name: 'Simulasi Jasa', icon: Calculator },
  { path: '/settings', name: 'Pengaturan', icon: Settings },
];

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Desktop Sidebar */}
      <aside 
        className={cn(
          "hidden md:flex flex-col border-r border-slate-200 bg-white transition-all duration-300 ease-in-out z-30",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100">
          <div className={cn("flex items-center gap-3 transition-opacity", !isSidebarOpen && "md:opacity-0")}>
            <div className="w-8 h-8 rounded-lg bg-medical-blue flex items-center justify-center medical-gradient ring-2 ring-medical-cyan/20">
              <Stethoscope className="w-5 h-5 text-medical-cyan" />
            </div>
            <span className="font-bold text-lg tracking-tight">MedShare <span className="text-medical-cyan">Pro</span></span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative",
                  isActive 
                    ? "bg-medical-blue text-white shadow-lg medical-gradient" 
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-medical-cyan" : "group-hover:text-medical-blue")} />
                {isSidebarOpen && <span className="font-medium text-sm">{item.name}</span>}
                {!isSidebarOpen && (
                   <div className="absolute left-full ml-2 px-2 py-1 bg-medical-blue text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                     {item.name}
                   </div>
                )}
                {isActive && isSidebarOpen && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute right-2 w-1.5 h-1.5 rounded-full bg-medical-cyan"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-red-500 hover:bg-red-50 transition-all group",
              !isSidebarOpen && "justify-center"
            )}
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span className="font-medium text-sm">Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-72 h-full bg-white flex flex-col p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-medical-blue flex items-center justify-center medical-gradient">
                    <Stethoscope className="w-6 h-6 text-medical-cyan" />
                  </div>
                  <span className="font-bold text-xl tracking-tight">MedShare <span className="text-medical-cyan">Pro</span></span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6 text-slate-500" />
                </button>
              </div>
              <nav className="flex-1 space-y-2">
                {sidebarItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all",
                        isActive ? "bg-medical-blue text-white shadow-xl medical-gradient" : "text-slate-600 hover:bg-slate-100"
                      )}
                    >
                      <item.icon className={cn("w-5 h-5", isActive ? "text-medical-cyan" : "")} />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
              <button 
                onClick={handleLogout}
                className="mt-auto flex items-center gap-4 px-4 py-4 rounded-2xl w-full text-red-500 hover:bg-red-50 transition-all font-semibold"
              >
                <LogOut className="w-5 h-5" />
                <span>Keluar</span>
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="sticky top-0 z-20 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 md:hidden hover:bg-slate-100 rounded-lg text-slate-600"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari tindakan atau dokter..." 
                className="pl-10 pr-4 py-1.5 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-medical-blue"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                <p className="text-xs font-medium text-slate-500">{user?.role}</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-cyan-gradient flex items-center justify-center text-white font-bold text-sm shadow-inner ring-2 ring-white">
                {user?.name?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <section className="p-6 max-w-[1600px] mx-auto min-h-[calc(100vh-64px)]">
           <Outlet />
        </section>

        {/* Floating Mobile Action Button if needed could go here */}
      </main>
    </div>
  );
}
