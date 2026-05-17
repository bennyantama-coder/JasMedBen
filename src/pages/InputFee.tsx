import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Search, 
  Calculator, 
  Save, 
  RefreshCcw, 
  Copy, 
  AlertCircle,
  CheckCircle2,
  Calendar as CalendarIcon,
  Stethoscope as StethoscopeIcon,
  Tag,
  Hash,
  FileText,
  ChevronRight
} from 'lucide-react';
import { useDataStore } from '../store/dataStore';
import { formatRupiah, cn } from '../lib/utils';
import { MedicalFee, Tariff, Doctor, TariffCategory, TariffType } from '../types';

export default function InputFee() {
  const { doctors, tariffs, addFee } = useDataStore();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedTariff, setSelectedTariff] = React.useState<Tariff | null>(null);
  const [selectedDoctor, setSelectedDoctor] = React.useState<Doctor | null>(() => doctors.find(d => d.id === 'd-benny') || doctors[0] || null);
  
  const [formData, setFormData] = React.useState({
    date: new Date().toISOString().split('T')[0],
    quantity: 1,
    notes: '',
    customRate: 0,
    customDoctorPercentage: 0,
    customRSPercentage: 0,
    customTaxRate: 0.05,
    type: 'Umum' as TariffType,
    hospital: 'RSUD' as 'RSUD' | 'RSI' | 'RSKB',
  });

  const [showSuccess, setShowSuccess] = React.useState(false);

  // Auto-fill from selected tariff
  React.useEffect(() => {
    if (selectedTariff) {
      setFormData(prev => ({
        ...prev,
        customRate: selectedTariff.baseRate,
        customDoctorPercentage: selectedTariff.doctorPercentage,
        customRSPercentage: selectedTariff.rsPercentage,
        customTaxRate: selectedTariff.defaultTaxRate,
        type: selectedTariff.type,
      }));
    }
  }, [selectedTariff]);

  // Real-time calculations
  const brute = formData.customRate * formData.quantity;
  const doctorFee = brute * (formData.customDoctorPercentage / 100);
  const rsFee = brute * (formData.customRSPercentage / 100);
  const taxAmount = doctorFee * formData.customTaxRate;
  const netto = doctorFee - taxAmount;

  const filteredTariffs = tariffs.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.code.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 5);

  const handleSave = () => {
    if (!selectedDoctor || (!selectedTariff && !searchTerm)) return;

    const newFee: Omit<MedicalFee, 'id' | 'createdAt'> = {
      date: formData.date,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      tariffId: selectedTariff?.id,
      actionName: selectedTariff?.name || searchTerm,
      category: selectedTariff?.category || 'Rawat Jalan',
      type: formData.type,
      rate: formData.customRate,
      quantity: formData.quantity,
      bruto: brute,
      doctorFee,
      rsFee,
      taxAmount,
      netto,
      doctorPercentage: formData.customDoctorPercentage,
      rsPercentage: formData.customRSPercentage,
      taxRate: formData.customTaxRate,
      hospital: formData.hospital,
      notes: formData.notes,
    };

    addFee(newFee);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    resetForm();
  };

  const resetForm = () => {
    setSelectedTariff(null);
    setSearchTerm('');
    setFormData({
      date: new Date().toISOString().split('T')[0],
      quantity: 1,
      notes: '',
      customRate: 0,
      customDoctorPercentage: 0,
      customRSPercentage: 0,
      customTaxRate: 0.05,
      type: 'Umum',
      hospital: 'RSUD',
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Input Jasa Medis</h1>
          <p className="text-slate-500 font-semibold">Catat transaksi tindakan medis harian dengan kalkulasi otomatis.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={resetForm}
            className="flex items-center gap-2 px-4 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-xl transition-all"
          >
            <RefreshCcw className="w-4 h-4" />
            RESET FORM
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-8">
          <section className="glass-card p-8 border-none space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Doctor Selection */}
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <StethoscopeIcon className="w-3.5 h-3.5 text-medical-cyan" /> Pilih Dokter
                </label>
                <select 
                   className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-semibold focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none appearance-none"
                   onChange={(e) => setSelectedDoctor(doctors.find(d => d.id === e.target.value) || null)}
                   value={selectedDoctor?.id || 'd-benny'}
                >
                   {doctors.map(doc => (
                     <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialization})</option>
                   ))}
                </select>
              </div>

              {/* Hospital Selection */}
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-medical-cyan" /> Rumah Sakit
                </label>
                <select 
                   className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-semibold focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none appearance-none"
                   onChange={(e) => setFormData({...formData, hospital: e.target.value as any})}
                   value={formData.hospital}
                >
                   <option value="RSUD">RSUD (Daerah)</option>
                   <option value="RSI">RSI (Islam)</option>
                   <option value="RSKB">RSKB (Bedah)</option>
                </select>
              </div>

              {/* Date Selection */}
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <CalendarIcon className="w-3.5 h-3.5 text-medical-cyan" /> Tanggal
                </label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-semibold focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none appearance-none"
                />
              </div>
            </div>

            {/* Action Search/Input */}
            <div className="space-y-3 relative">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-medical-cyan" /> Nama Tindakan / Prosedur
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ketik nama tindakan atau kode (misal: Sectio, Konsul...)" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 pl-12 font-bold focus:ring-4 focus:ring-medical-cyan/10 focus:border-medical-cyan outline-none"
                />
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              </div>
              
              {/* Search Suggestions */}
              {searchTerm && !selectedTariff && filteredTariffs.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">
                  {filteredTariffs.map((t) => (
                    <button 
                      key={t.id}
                      onClick={() => {
                        setSelectedTariff(t);
                        setSearchTerm(t.name);
                      }}
                      className="w-full text-left px-6 py-4 hover:bg-slate-50 flex items-center justify-between group transition-colors"
                    >
                      <div>
                        <p className="font-bold text-slate-900">{t.name}</p>
                        <p className="text-xs font-bold text-slate-400">{t.code} • {t.category}</p>
                      </div>
                      <Plus className="w-5 h-5 text-slate-300 group-hover:text-medical-cyan transition-colors" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Detailed Parameters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tarif Satuan (IDR)</label>
                  <input 
                    type="number" 
                    value={formData.customRate}
                    onChange={(e) => setFormData({...formData, customRate: Number(e.target.value)})}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 font-bold focus:border-medical-cyan outline-none"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Jumlah</label>
                  <input 
                    type="number" 
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 font-bold focus:border-medical-cyan outline-none"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tipe Pasien</label>
                  <select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as TariffType})}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 font-bold focus:border-medical-cyan outline-none"
                  >
                    <option value="Umum">Umum</option>
                    <option value="BPJS">BPJS</option>
                    <option value="Asuransi">Asuransi</option>
                    <option value="VIP">VIP</option>
                  </select>
               </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Jasa Dokter (%)</label>
                  <input 
                    type="number" 
                    value={formData.customDoctorPercentage}
                    onChange={(e) => setFormData({...formData, customDoctorPercentage: Number(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-bold focus:border-emerald-500 outline-none text-emerald-600"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Potongan RS (%)</label>
                  <input 
                    type="number" 
                    value={formData.customRSPercentage}
                    onChange={(e) => setFormData({...formData, customRSPercentage: Number(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-bold focus:border-indigo-500 outline-none text-indigo-600"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pajak PPh 21 (%)</label>
                  <input 
                    type="number" 
                    value={formData.customTaxRate * 100}
                    onChange={(e) => setFormData({...formData, customTaxRate: Number(e.target.value) / 100})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-bold focus:border-amber-500 outline-none text-amber-600"
                  />
               </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-medical-cyan" /> Catatan Tambahan
              </label>
              <textarea 
                rows={3}
                placeholder="Tambah catatan jika ada sharing jasa atau keterangan khusus..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-medium focus:border-medical-cyan outline-none resize-none"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>
          </section>

          <AnimatePresence>
            {showSuccess && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-4 text-emerald-700 font-bold"
              >
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                Data berhasil disimpan ke sistem dan antrian rekapitulasi.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dynamic Calculator Preview Sidebar */}
        <div className="space-y-6">
          <div className="glass-card p-8 border-none bg-medical-blue text-white medical-gradient sticky top-24">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-white/10 rounded-lg">
                <Calculator className="w-6 h-6 text-medical-cyan" />
              </div>
              <h3 className="text-xl font-black tracking-tight underline decoration-medical-cyan underline-offset-8">Preview Kalkulasi</h3>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Total Bruto</p>
                  <p className="text-lg font-bold text-white/60">{formData.quantity}x {formatRupiah(formData.customRate)}</p>
                </div>
                <p className="text-xl font-black">{formatRupiah(brute)}</p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-white/50 uppercase tracking-widest text-[10px]">Jasa Dokter ({formData.customDoctorPercentage}%)</span>
                  <span className="font-black text-emerald-400">+{formatRupiah(doctorFee)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-white/50 uppercase tracking-widest text-[10px]">Sharing RS ({formData.customRSPercentage}%)</span>
                  <span className="font-black text-white/80">-{formatRupiah(rsFee)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-white/50 uppercase tracking-widest text-[10px]">Pajak PPh 21 ({formData.customTaxRate * 100}%)</span>
                  <span className="font-black text-amber-400">-{formatRupiah(taxAmount)}</span>
                </div>
              </div>

              <div className="pt-6 border-t-2 border-dashed border-white/20">
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-medical-cyan mb-1">Take Home Pay (Netto)</p>
                <h2 className="text-4xl font-black tracking-tighter text-white drop-shadow-lg">{formatRupiah(netto)}</h2>
              </div>

              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                disabled={!selectedDoctor || (!selectedTariff && !searchTerm)}
                className="w-full mt-8 bg-medical-cyan text-medical-blue py-4 rounded-2xl font-black text-lg tracking-widest hover:bg-white transition-all shadow-xl shadow-cyan-500/20 disabled:opacity-30 disabled:cursor-not-allowed group"
              >
                SIMPAN DATA <ChevronRight className="inline-block transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
            
            {(!selectedDoctor || (!selectedTariff && !searchTerm)) && (
              <div className="mt-6 flex items-start gap-2 text-white/40 italic text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p>Lengkapi pilihan dokter dan tindakan untuk mengaktifkan tombol simpan.</p>
              </div>
            )}
          </div>

          <div className="glass-card p-6 border-none bg-slate-900 group overflow-hidden relative">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Tag className="w-32 h-32 text-white -mr-12 -mt-12 rotate-12" />
             </div>
             <h4 className="text-white font-black text-sm tracking-widest uppercase mb-4">Tips Efisiensi</h4>
             <ul className="text-white/60 text-xs font-medium space-y-3 relative z-10">
                <li className="flex gap-2">
                   <div className="w-4 h-4 rounded bg-medical-cyan/20 flex-shrink-0" />
                   Gunakan <kbd className="bg-white/10 px-1 rounded">Alt+N</kbd> untuk fokus ke pencarian tindakan.
                </li>
                <li className="flex gap-2">
                   <div className="w-4 h-4 rounded bg-medical-cyan/20 flex-shrink-0" />
                   Data tarif akan di-snapshot saat ini. Perubahan Master Tarif di masa depan tidak akan mengubah data historis ini.
                </li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
