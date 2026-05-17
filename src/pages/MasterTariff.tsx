import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Copy, 
  Download, 
  Upload,
  MoreVertical,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useDataStore } from '../store/dataStore';
import { formatRupiah, cn } from '../lib/utils';
import { Tariff, TariffCategory, TariffType } from '../types';

export default function MasterTariff() {
  const { tariffs, addTariff, updateTariff, deleteTariff } = useDataStore();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingTariff, setEditingTariff] = React.useState<Tariff | null>(null);

  const categories: TariffCategory[] = ['Rawat Jalan', 'Rawat Inap', 'ICU', 'Cathlab', 'Echo', 'Konsul', 'Operasi'];
  const types: TariffType[] = ['Umum', 'BPJS', 'Asuransi', 'VIP'];

  const filteredTariffs = tariffs.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [formData, setFormData] = React.useState<Partial<Tariff>>({
    name: '',
    code: '',
    category: 'Rawat Jalan',
    type: 'Umum',
    baseRate: 0,
    doctorPercentage: 40,
    rsPercentage: 60,
    defaultTaxRate: 0.05,
    isActive: true,
  });

  const handleToggleActive = (tariff: Tariff) => {
    updateTariff(tariff.id, { isActive: !tariff.isActive });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTariff) {
      updateTariff(editingTariff.id, formData);
    } else {
      addTariff(formData as any);
    }
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setEditingTariff(null);
    setFormData({
      name: '',
      code: '',
      category: 'Rawat Jalan',
      type: 'Umum',
      baseRate: 0,
      doctorPercentage: 40,
      rsPercentage: 60,
      defaultTaxRate: 0.05,
      isActive: true,
    });
  };

  const openEditModal = (tariff: Tariff) => {
    setEditingTariff(tariff);
    setFormData(tariff);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Master Tarif Tindakan</h1>
          <p className="text-slate-500 font-semibold italic text-sm">Pusat pengaturan tarif layanan dan pembagian jasa dokter RS.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-4 py-2 text-slate-600 font-bold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-sm uppercase tracking-wider">
              <Download className="w-4 h-4" /> Export Excel
           </button>
           <button 
             onClick={() => { resetForm(); setIsModalOpen(true); }}
             className="flex items-center gap-2 px-5 py-2.5 bg-medical-blue text-white rounded-xl shadow-lg shadow-blue-900/10 font-black text-sm medical-gradient hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
           >
              <Plus className="w-5 h-5" /> Tambah Tarif
           </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 border-none flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
           <input 
              type="text" 
              placeholder="Cari kode atau nama tindakan..."
              className="w-full pl-12 pr-4 py-3 bg-slate-100/50 border-none rounded-xl focus:ring-2 focus:ring-medical-cyan outline-none font-semibold text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
           <select className="bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-sm text-slate-600 outline-none min-w-[150px]">
              <option>Semua Kategori</option>
              {categories.map(c => <option key={c}>{c}</option>)}
           </select>
           <button className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-500">
              <Filter className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Tariffs Table */}
      <div className="glass-card border-none overflow-hidden bg-white/40">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Kode</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tindakan</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Kategori & Tipe</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tarif Dasar</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Sharing (Dr/RS)</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Pajak</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTariffs.map((t) => (
                <tr key={t.id} className="group hover:bg-white transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded truncate max-w-[80px] inline-block">{t.code}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-black text-slate-900 leading-tight">{t.name}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">ID: {t.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                         <Zap className="w-3 h-3 text-amber-500" /> {t.category}
                      </span>
                      <span className={cn(
                        "text-[10px] font-black px-2 py-0.5 rounded-full w-fit uppercase tracking-tighter",
                        t.type === 'VIP' ? "bg-purple-100 text-purple-700" :
                        t.type === 'BPJS' ? "bg-emerald-100 text-emerald-700" :
                        "bg-blue-100 text-blue-700"
                      )}>{t.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-black text-slate-900">{formatRupiah(t.baseRate)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="text-center">
                          <p className="text-[10px] font-black text-emerald-500">{t.doctorPercentage}%</p>
                          <p className="text-[8px] font-bold text-slate-300 uppercase">Dokter</p>
                       </div>
                       <div className="w-[1px] h-6 bg-slate-100" />
                       <div className="text-center">
                          <p className="text-[10px] font-black text-indigo-500">{t.rsPercentage}%</p>
                          <p className="text-[8px] font-bold text-slate-300 uppercase">RS</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-xs text-slate-600">{t.defaultTaxRate * 100}%</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleToggleActive(t)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all",
                        t.isActive ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-slate-50 text-slate-400 border-slate-100"
                      )}
                    >
                      {t.isActive ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {t.isActive ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => openEditModal(t)}
                        className="p-2 text-slate-400 hover:text-medical-blue hover:bg-slate-100 rounded-lg transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteTariff(t.id)}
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
        
        {/* Pagination */}
        <div className="p-6 border-t border-slate-100 flex items-center justify-between">
           <p className="text-sm font-bold text-slate-400">Menampilkan {filteredTariffs.length} dari {tariffs.length} tarif tindakan</p>
           <div className="flex items-center gap-2">
              <button className="p-2 border border-slate-200 rounded-lg disabled:opacity-30" disabled><ChevronLeft className="w-5 h-5" /></button>
              <div className="flex items-center gap-1">
                 <button className="w-8 h-8 flex items-center justify-center bg-medical-blue text-white rounded-lg text-sm font-bold">1</button>
              </div>
              <button className="p-2 border border-slate-200 rounded-lg disabled:opacity-30" disabled><ChevronRight className="w-5 h-5" /></button>
           </div>
        </div>
      </div>

      {/* Modal - CRUD Tariff */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
               <div className="p-8 border-b border-slate-100 flex items-center justify-between medical-gradient text-white">
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">{editingTariff ? 'Edit Tarif' : 'Tambah Tarif Baru'}</h2>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-1">Konfigurasi Master Data Layanan</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full text-white/80">
                    <XCircle className="w-7 h-7" />
                  </button>
               </div>
               
               <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Kode Tindakan</label>
                        <input 
                           required
                           className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none"
                           placeholder="CT001"
                           value={formData.code}
                           onChange={(e) => setFormData({...formData, code: e.target.value})}
                        />
                     </div>
                     <div className="space-y-2 col-span-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tipe Layanan</label>
                        <select 
                           className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-medical-cyan outline-none"
                           value={formData.type}
                           onChange={(e) => setFormData({...formData, type: e.target.value as TariffType})}
                        >
                           {types.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Nama Tindakan</label>
                     <input 
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-black text-lg focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none"
                        placeholder="Masukkan nama tindakan medis..."
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                     />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Kategori</label>
                        <select 
                           className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-medical-cyan outline-none"
                           value={formData.category}
                           onChange={(e) => setFormData({...formData, category: e.target.value as TariffCategory})}
                        >
                           {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tarif Dasar (IDR)</label>
                        <input 
                           required type="number"
                           className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-black text-lg focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none"
                           value={formData.baseRate}
                           onChange={(e) => setFormData({...formData, baseRate: Number(e.target.value)})}
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest text-center block">Dr %</label>
                        <input 
                           type="number"
                           className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 font-black text-center text-emerald-600"
                           value={formData.doctorPercentage}
                           onChange={(e) => setFormData({...formData, doctorPercentage: Number(e.target.value)})}
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest text-center block">RS %</label>
                        <input 
                           type="number"
                           className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 font-black text-center text-indigo-600"
                           value={formData.rsPercentage}
                           onChange={(e) => setFormData({...formData, rsPercentage: Number(e.target.value)})}
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-amber-600 uppercase tracking-widest text-center block">Pajak %</label>
                        <input 
                           type="number"
                           className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 font-black text-center text-amber-600"
                           value={Number(formData.defaultTaxRate) * 100}
                           onChange={(e) => setFormData({...formData, defaultTaxRate: Number(e.target.value)/100})}
                        />
                     </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                     <button 
                        type="button" 
                        onClick={() => setIsModalOpen(false)}
                        className="flex-1 py-4 text-slate-500 font-bold hover:bg-slate-100 rounded-2xl transition-all uppercase tracking-[0.2em] text-xs"
                     >
                        Batal
                     </button>
                     <button 
                        type="submit"
                        className="flex-2 py-4 bg-medical-blue text-white rounded-2xl font-black text-sm tracking-[0.2em] medical-gradient shadow-xl shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase"
                     >
                        Simpan Perubahan
                     </button>
                  </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
