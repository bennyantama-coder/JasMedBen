import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Search, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight,
  ShieldAlert,
  Activity,
  CheckCircle2,
  XCircle,
  FileBadge2,
  UserPlus,
  X
} from 'lucide-react';
import { useDataStore } from '../store/dataStore';
import { cn } from '../lib/utils';
import { Doctor } from '../types';

export default function Doctors() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useDataStore();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingDoctor, setEditingDoctor] = React.useState<Doctor | null>(null);

  const [formData, setFormData] = React.useState<Partial<Doctor>>({
    name: '',
    specialization: '',
    defaultFeePercentage: 40,
    npwp: '',
    taxStatus: 'PKP',
    sipNumber: '',
    isActive: true,
  });

  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDoctor) {
      updateDoctor(editingDoctor.id, formData);
    } else {
      addDoctor(formData as any);
    }
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setEditingDoctor(null);
    setFormData({
      name: '',
      specialization: '',
      defaultFeePercentage: 40,
      npwp: '',
      taxStatus: 'PKP',
      sipNumber: '',
      isActive: true,
    });
  };

  const openEditModal = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setFormData(doctor);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Manajemen Dokter</h1>
          <p className="text-slate-500 font-semibold italic text-sm">Kelola data tenaga medis dan konfigurasi default jasa dokter.</p>
        </div>
        <button 
           onClick={() => { resetForm(); setIsModalOpen(true); }}
           className="flex items-center gap-2 px-5 py-3 bg-medical-blue text-white rounded-2xl shadow-lg shadow-blue-900/10 font-black text-sm medical-gradient hover:scale-105 transition-all uppercase tracking-widest"
         >
            <UserPlus className="w-5 h-5" /> Registrasi Dokter
         </button>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-none bg-white">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                 <FileBadge2 className="w-6 h-6" />
              </div>
              <div>
                 <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Dokter</p>
                 <p className="text-2xl font-black text-slate-900">{doctors.length}</p>
              </div>
           </div>
        </div>
        <div className="glass-card p-6 border-none bg-white">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                 <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                 <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Status Aktif</p>
                 <p className="text-2xl font-black text-slate-900">{doctors.filter(d => d.isActive).length}</p>
              </div>
           </div>
        </div>
        <div className="glass-card p-6 border-none bg-slate-900 text-white medical-gradient">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-medical-cyan">
                 <Activity className="w-6 h-6" />
              </div>
              <div>
                 <p className="text-xs font-black text-white/40 uppercase tracking-widest">Dokter PKP</p>
                 <p className="text-2xl font-black">{doctors.filter(d => d.taxStatus === 'PKP').length}</p>
              </div>
           </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="glass-card border-none bg-white/40">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
           <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                 type="text" 
                 placeholder="Cari nama atau spesialisasi..."
                 className="w-full pl-12 pr-4 py-3 bg-slate-100/50 border-none rounded-xl outline-none font-bold text-sm"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left truncate">
            <thead>
               <tr className="bg-slate-100/50 border-b border-slate-200">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity & Specialty</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">SIP Number</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Tax Status</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Default %</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               {filteredDoctors.map((doc) => (
                  <tr key={doc.id} className="group hover:bg-white transition-all duration-300">
                     <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-500 ring-2 ring-transparent group-hover:ring-medical-cyan group-hover:text-medical-cyan transition-all">
                              {doc.name.charAt(4)}
                           </div>
                           <div>
                              <h4 className="font-black text-slate-900 tracking-tight">{doc.name}</h4>
                              <p className="text-xs font-bold text-slate-400 uppercase">{doc.specialization}</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-center">
                        <span className="font-mono text-xs font-bold text-slate-600 bg-slate-50 px-2 py-1 rounded">{doc.sipNumber}</span>
                     </td>
                     <td className="px-6 py-4 text-center">
                        <span className={cn(
                           "text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-wider",
                           doc.taxStatus === 'PKP' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"
                        )}>{doc.taxStatus}</span>
                     </td>
                     <td className="px-6 py-4 text-center font-black text-lg text-emerald-600">{doc.defaultFeePercentage}%</td>
                     <td className="px-6 py-4 text-center">
                        <span className={cn(
                           "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                           doc.isActive ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-slate-50 text-slate-400 border border-slate-100"
                        )}>
                           {doc.isActive ? 'Aktif' : 'Cuti'}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button 
                              onClick={() => openEditModal(doc)}
                              className="p-2 text-slate-400 hover:text-medical-blue hover:bg-slate-100 rounded-lg transition-all"
                           >
                              <Edit2 className="w-4 h-4" />
                           </button>
                           <button 
                              onClick={() => deleteDoctor(doc.id)}
                              className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                           >
                              <Trash2 className="w-4 h-4" />
                           </button>
                        </div>
                     </td>
                  </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
               onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 30 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 30 }}
               className="relative w-full max-w-xl bg-white rounded-[2rem] shadow-2xl overflow-hidden"
               onClick={(e) => e.stopPropagation()}
            >
               <div className="p-8 pb-0 flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">{editingDoctor ? 'Update Profil' : 'Dokter Baru'}</h2>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-1">Registrasi Tenaga Medis Enterpise MedShare</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                    <X className="w-6 h-6" />
                  </button>
               </div>

               <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="space-y-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Lengkap & Gelar</label>
                        <input 
                           required
                           className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-lg focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none transition-all"
                           placeholder="Contoh: Dr. Andi Pratama, Sp.A"
                           value={formData.name}
                           onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Spesialisasi</label>
                           <input 
                              required
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-semibold focus:border-medical-cyan outline-none"
                              placeholder="Kandungan, Bedah, dll"
                              value={formData.specialization}
                              onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                           />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nomor SIP</label>
                           <input 
                              required
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-semibold focus:border-medical-cyan outline-none"
                              placeholder="SIP/123/2024"
                              value={formData.sipNumber}
                              onChange={(e) => setFormData({...formData, sipNumber: e.target.value})}
                           />
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NPWP</label>
                           <input 
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-semibold focus:border-medical-cyan outline-none"
                              placeholder="12.345.678.9-012.000"
                              value={formData.npwp}
                              onChange={(e) => setFormData({...formData, npwp: e.target.value})}
                           />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Default Jasa (%)</label>
                           <input 
                              type="number"
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-black text-lg text-emerald-600 focus:border-emerald-500 outline-none"
                              value={formData.defaultFeePercentage}
                              onChange={(e) => setFormData({...formData, defaultFeePercentage: Number(e.target.value)})}
                           />
                        </div>
                     </div>

                     <div className="flex items-center gap-6 pt-2">
                        <div className="flex items-center gap-2">
                           <input 
                              type="checkbox" 
                              id="active-status"
                              checked={formData.isActive}
                              onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                              className="w-5 h-5 rounded border-slate-300 text-medical-blue focus:ring-medical-cyan"
                           />
                           <label htmlFor="active-status" className="font-bold text-sm text-slate-600">Dokter Status Aktif</label>
                        </div>
                        <div className="flex items-center gap-3">
                           <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Status Pajak:</span>
                           <div className="flex bg-slate-100 p-1 rounded-xl">
                              {['PKP', 'Non-PKP'].map(s => (
                                 <button
                                    key={s}
                                    type="button"
                                    onClick={() => setFormData({...formData, taxStatus: s as any})}
                                    className={cn(
                                       "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                                       formData.taxStatus === s ? "bg-white text-medical-blue shadow-sm" : "text-slate-400"
                                    )}
                                 >
                                    {s}
                                 </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </div>

                  <button 
                     type="submit"
                     className="w-full py-5 bg-medical-blue text-white rounded-[1.5rem] font-black text-base tracking-[0.2em] uppercase medical-gradient shadow-xl shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                     {editingDoctor ? 'PERBARUI DATA DOKTER' : 'SIMPAN PENDAFTARAN'}
                  </button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
