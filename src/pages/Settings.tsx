import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Database, 
  Bell, 
  Smartphone, 
  Palette, 
  Code,
  Save,
  Plus,
  Trash2,
  Edit2,
  Info,
  CheckCircle2
} from 'lucide-react';
import { useDataStore } from '../store/dataStore';
import { cn } from '../lib/utils';
import { FormulaPreset } from '../types';

export default function Settings() {
  const { formulas } = useDataStore();
  const [activeTab, setActiveTab] = React.useState('formulas');
  const [showSaved, setShowSaved] = React.useState(false);

  const tabs = [
    { id: 'formulas', name: 'Preset Formula', icon: Code },
    { id: 'general', name: 'Aplikasi', icon: Smartphone },
    { id: 'security', name: 'Keamanan', icon: ShieldCheck },
    { id: 'billing', name: 'Informasi RS', icon: Database },
  ];

  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto pb-20 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Pengaturan Sistem</h1>
        <p className="text-slate-500 font-semibold italic text-sm">Konfigurasi parameter global, formula sharing, dan manajemen hak akses.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation Rail */}
        <aside className="lg:w-64 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
           {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all whitespace-nowrap text-sm font-black uppercase tracking-widest",
                  activeTab === tab.id 
                    ? "bg-medical-blue text-white medical-gradient shadow-lg shadow-blue-900/10" 
                    : "text-slate-400 hover:bg-slate-100"
                )}
              >
                <tab.icon className={cn("w-5 h-5", activeTab === tab.id ? "text-medical-cyan" : "")} />
                {tab.name}
              </button>
           ))}
        </aside>

        {/* Content Area */}
        <div className="flex-1 space-y-8">
           {activeTab === 'formulas' && (
             <motion.section 
               initial={{ opacity: 0, y: 10 }} 
               animate={{ opacity: 1, y: 0 }}
               className="space-y-8"
             >
                <div className="glass-card p-8 border-none bg-white">
                   <div className="flex items-center justify-between mb-8">
                      <div>
                         <h3 className="text-xl font-black text-slate-900 tracking-tight">Formula Jasa Medis</h3>
                         <p className="text-sm font-medium text-slate-500 mt-1">Preset pembagian persentase antara Dokter dan Rumah Sakit.</p>
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-100 transition-all">
                         <Plus className="w-4 h-4" /> Tambah Preset
                      </button>
                   </div>

                   <div className="space-y-4">
                      {formulas.map((f) => (
                        <div key={f.id} className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-medical-cyan/30 transition-all">
                           <div className="flex gap-4">
                              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 font-black">
                                 {f.name.charAt(0)}
                              </div>
                              <div>
                                 <h4 className="font-black text-slate-900 tracking-tight">{f.name}</h4>
                                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{f.category}</p>
                              </div>
                           </div>
                           
                           <div className="flex items-center gap-8">
                              <div className="text-center">
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Dokter</p>
                                 <p className="text-lg font-black text-emerald-600">{f.doctorPercentage}%</p>
                              </div>
                              <div className="text-center">
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Rumah Sakit</p>
                                 <p className="text-lg font-black text-medical-blue">{f.rsPercentage}%</p>
                              </div>
                              {f.otherSharingPercentage > 0 && (
                                <div className="text-center">
                                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Lain-lain</p>
                                   <p className="text-lg font-black text-amber-600">{f.otherSharingPercentage}%</p>
                                </div>
                              )}
                           </div>

                           <div className="flex gap-2">
                              <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-medical-blue hover:border-medical-blue transition-all">
                                 <Edit2 className="w-4 h-4" />
                              </button>
                              <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-rose-500 hover:border-rose-500 transition-all">
                                 <Trash2 className="w-4 h-4" />
                              </button>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="glass-card p-8 border-none bg-slate-900 text-white medical-gradient">
                   <div className="flex items-start gap-4">
                      <div className="p-3 bg-white/10 rounded-2xl">
                         <Info className="w-6 h-6 text-medical-cyan" />
                      </div>
                      <div className="space-y-2">
                         <h4 className="text-lg font-black tracking-tight">Info Implementasi Formula</h4>
                         <p className="text-sm font-medium text-white/60 leading-relaxed">
                            Perubahan formula di sini akan menjadi preset saat melakukan input jasa medis baru. 
                            Setiap departemen dapat memiliki regulasi pembagian jasa yang berbeda-beda sesuai kebijakan rumah sakit.
                            Gunakan preset untuk memastikan konsistensi laporan keuangan antar departemen.
                         </p>
                      </div>
                   </div>
                </div>
             </motion.section>
           )}

           {activeTab === 'general' && (
             <motion.section 
               initial={{ opacity: 0, y: 10 }} 
               animate={{ opacity: 1, y: 0 }}
               className="glass-card p-8 border-none bg-white space-y-8"
             >
                <div className="space-y-6">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight">Kustomisasi Dashboard</h3>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Aplikasi / Institusi</label>
                         <input 
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-medical-cyan outline-none"
                            defaultValue="RS Medika Persada Jakarta"
                         />
                      </div>
                      <div className="space-y-3">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mata Uang Default</label>
                         <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-medical-cyan outline-none">
                            <option>IDR (Rupiah Indonesia)</option>
                            <option>USD (US Dollar)</option>
                         </select>
                      </div>
                   </div>

                   <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="space-y-0.5">
                         <h4 className="font-black text-slate-900 text-sm tracking-tight">Dark Mode System</h4>
                         <p className="text-xs font-medium text-slate-500">Aktifkan tema gelap otomatis sesuai sistem.</p>
                      </div>
                      <div className="w-12 h-6 bg-slate-200 rounded-full relative p-1 cursor-pointer">
                         <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                   </div>

                   <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="space-y-0.5">
                         <h4 className="font-black text-slate-900 text-sm tracking-tight">PWA Capabilities</h4>
                         <p className="text-xs font-medium text-slate-500">Aktifkan notifikasi dan install aplikasi di homescreen.</p>
                      </div>
                      <div className="w-12 h-6 bg-medical-blue rounded-full relative p-1 cursor-pointer">
                         <div className="absolute right-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                   </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-between items-center">
                   <p className="text-xs font-bold text-slate-400 flex items-center gap-2">
                       <ShieldCheck className="w-4 h-4" /> Konfigurasi aman & tersimpan otomatis
                   </p>
                   <button 
                     onClick={handleSave}
                     className="px-8 py-3 bg-medical-blue text-white rounded-2xl font-black text-xs uppercase tracking-widest medical-gradient shadow-xl shadow-blue-900/10 hover:scale-105 active:scale-95 transition-all"
                   >
                     SIMPAN PERUBAHAN
                   </button>
                </div>
             </motion.section>
           )}
        </div>
      </div>

      <AnimatePresence>
        {showSaved && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-3 z-50 border border-white/10"
          >
             <CheckCircle2 className="w-6 h-6 text-medical-cyan" />
             <span className="font-black text-sm uppercase tracking-widest">Pengaturan berhasil diperbarui</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
