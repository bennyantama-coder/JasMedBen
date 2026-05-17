import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Stethoscope, Lock, Mail, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Role } from '../types';

export default function Login() {
  const [email, setEmail] = React.useState('admin@medshare.pro');
  const [password, setPassword] = React.useState('password');
  const [role, setRole] = React.useState<Role>('ADMIN');
  const [isLoading, setIsLoading] = React.useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      login(email, role);
      setIsLoading(false);
      navigate('/');
    }, 1500);
  };

  const roles: { id: Role, label: string }[] = [
    { id: 'ADMIN', label: 'Administrator' },
    { id: 'FINANCE', label: 'Finance' },
    { id: 'DOCTOR', label: 'Doctor' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-100/50 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full bg-cyan-100/30 blur-[150px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-lg px-6"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-medical-blue medical-gradient mb-6 shadow-2xl shadow-blue-900/40 relative group"
          >
            <Stethoscope className="w-10 h-10 text-medical-cyan group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-1 rounded-full shadow-lg">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </motion.div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">MedShare <span className="text-medical-cyan uppercase text-3xl align-top ml-1">Pro</span></h1>
          <p className="text-slate-500 mt-3 font-semibold text-lg">Rumah Sakit Enterprise Finance System</p>
        </div>

        <div className="glass-card p-10 border-white/40 shadow-2xl shadow-slate-200/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-medical-blue transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan focus:bg-white outline-none transition-all font-medium"
                  placeholder="name@hospital.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-1">Access Credentials</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-medical-blue transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan focus:bg-white outline-none transition-all font-medium"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-1">System Role</label>
              <div className="grid grid-cols-3 gap-3">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={cn(
                      "py-3 px-1 rounded-xl text-xs font-black uppercase tracking-wider transition-all border-2",
                      role === r.id 
                        ? "bg-medical-blue text-white border-medical-blue medical-gradient shadow-lg" 
                        : "bg-white text-slate-500 border-slate-100 hover:border-slate-300"
                    )}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full py-4 bg-medical-blue text-white rounded-2xl font-black text-lg tracking-widest medical-gradient shadow-xl shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>MASUK KE DASHBOARD <ChevronRight className="w-6 h-6" /></>
              )}
            </button>
          </form>

          <p className="text-center mt-8 text-sm font-semibold text-slate-400">
            Masalah akses? Hubungi <a href="#" className="text-medical-cyan hover:underline">IT Hospital Support</a>
          </p>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
           {/* Mock Hospital Partners/Certifications */}
           <div className="text-[10px] font-black tracking-widest text-slate-400 uppercase">ISO 27001 SECURE</div>
           <div className="text-[10px] font-black tracking-widest text-slate-400 uppercase">HIPAA COMPLIANT</div>
           <div className="text-[10px] font-black tracking-widest text-slate-400 uppercase">BANK-LEVEL ENCRYPTION</div>
        </div>
      </motion.div>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
