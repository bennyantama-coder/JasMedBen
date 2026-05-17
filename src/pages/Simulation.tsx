import React from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, 
  ArrowRight, 
  Trash2, 
  Plus, 
  Info, 
  ArrowDownToLine, 
  Zap,
  TrendingUp,
  Percent,
  CheckCircle2
} from 'lucide-react';
import { formatRupiah, cn } from '../lib/utils';
import { SimulationResult } from '../types';

export default function Simulation() {
  const [simulations, setSimulations] = React.useState<SimulationResult[]>([]);
  const [formData, setFormData] = React.useState({
    name: 'Operasi Dasar',
    tarif: 5000000,
    doctorPercentage: 40,
    rsPercentage: 60,
    taxRate: 5,
  });

  const calculateSim = () => {
    const bruto = formData.tarif;
    const doctorFee = bruto * (formData.doctorPercentage / 100);
    const rsFee = bruto * (formData.rsPercentage / 100);
    const taxAmount = doctorFee * (formData.taxRate / 100);
    const netto = doctorFee - taxAmount;

    const newSim: SimulationResult = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      tarif: formData.tarif,
      doctorPercentage: formData.doctorPercentage,
      rsPercentage: formData.rsPercentage,
      taxRate: formData.taxRate,
      bruto,
      doctorFee,
      rsFee,
      taxAmount,
      netto,
    };

    setSimulations([newSim, ...simulations]);
  };

  const removeSim = (id: string) => {
    setSimulations(simulations.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Simulasi Jasa Medis</h1>
        <p className="text-slate-500 font-semibold italic text-sm">Mode simulasi tanpa penyimpanan data. Bandingkan beberapa skenario pendapatan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Input Control */}
        <section className="glass-card p-8 border-none bg-white space-y-6 lg:sticky lg:top-24">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-50 rounded-xl">
                 <Calculator className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-black tracking-tight">Setup Simulasi</h3>
           </div>

           <div className="space-y-4">
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Skenario / Nama Tindakan</label>
                 <input 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-medical-cyan outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                 />
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Estimasi Tarif (IDR)</label>
                 <input 
                    type="number"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-black text-2xl tracking-tighter text-slate-900 focus:border-medical-cyan outline-none"
                    value={formData.tarif}
                    onChange={(e) => setFormData({...formData, tarif: Number(e.target.value)})}
                 />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2 text-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2 flex items-center justify-center gap-1"><Percent className="w-3 h-3" /> Dr</p>
                    <input 
                       type="number"
                       className="w-full bg-white border border-slate-200 rounded-xl px-2 py-2 font-black text-center text-emerald-600"
                       value={formData.doctorPercentage}
                       onChange={(e) => setFormData({...formData, doctorPercentage: Number(e.target.value)})}
                    />
                 </div>
                 <div className="space-y-2 text-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2 flex items-center justify-center gap-1"><Percent className="w-3 h-3" /> RS</p>
                    <input 
                       type="number"
                       className="w-full bg-white border border-slate-200 rounded-xl px-2 py-2 font-black text-center text-indigo-600"
                       value={formData.rsPercentage}
                       onChange={(e) => setFormData({...formData, rsPercentage: Number(e.target.value)})}
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Estimasi Pajak %</label>
                 <input 
                    type="number"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 font-bold focus:border-medical-cyan outline-none"
                    value={formData.taxRate}
                    onChange={(e) => setFormData({...formData, taxRate: Number(e.target.value)})}
                 />
              </div>

              <button 
                 onClick={calculateSim}
                 className="w-full py-5 bg-emerald-600 text-white rounded-3xl font-black text-sm tracking-[0.2em] uppercase shadow-xl shadow-emerald-900/10 hover:bg-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                 RUN SIMULATION <Zap className="w-5 h-5" />
              </button>
           </div>

           <div className="pt-4 border-t border-slate-100">
              <div className="flex gap-2 text-slate-400">
                 <Info className="w-4 h-4 flex-shrink-0" />
                 <p className="text-[10px] font-bold leading-relaxed italic uppercase tracking-wider">Simulasi ini hanya perkiraan. Hasil akhir mungkin berbeda tergantung pada kebijakan RS dan status pajak NPWP dokter.</p>
              </div>
           </div>
        </section>

        {/* Results List */}
        <div className="lg:col-span-2 space-y-6">
           {simulations.length === 0 ? (
             <div className="glass-card p-20 border-3 border-dashed border-slate-200 bg-transparent flex flex-col items-center justify-center text-slate-300">
                <Calculator className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-black uppercase tracking-[0.2em] text-xs">Belum ada simulasi yang dijalankan</p>
             </div>
           ) : (
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                     <TrendingUp className="w-6 h-6 text-medical-cyan" /> Result Comparison
                  </h3>
                  <button onClick={() => setSimulations([])} className="text-rose-500 font-black text-[10px] uppercase tracking-widest hover:underline">Clear All Results</button>
               </div>

               {simulations.map((sim, i) => (
                  <motion.div 
                    key={sim.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-8 border-none bg-white relative group overflow-hidden"
                  >
                     <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => removeSim(sim.id)} className="p-2 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-100 transition-all">
                           <Trash2 className="w-5 h-5" />
                        </button>
                     </div>

                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-1">
                           <span className="bg-slate-900 text-medical-cyan text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest mb-2 inline-block">Scenario #{simulations.length - i}</span>
                           <h4 className="text-2xl font-black text-slate-900 tracking-tight">{sim.name}</h4>
                           <p className="text-sm font-bold text-slate-400">Tarif Dasar: {formatRupiah(sim.tarif)}</p>
                        </div>

                        <div className="flex items-center gap-8">
                           <div className="text-center">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Dr Fee ({sim.doctorPercentage}%)</p>
                              <p className="text-lg font-black text-slate-900">{formatRupiah(sim.doctorFee)}</p>
                           </div>
                           <div className="w-[1px] h-12 bg-slate-100 hidden md:block" />
                           <div className="text-right">
                              <p className="text-[10px] font-black text-medical-cyan uppercase tracking-widest mb-1 flex items-center justify-end gap-1">Net Take Home <CheckCircle2 className="w-3 h-3" /></p>
                              <p className="text-3xl font-black text-medical-blue tracking-tighter">{formatRupiah(sim.netto)}</p>
                           </div>
                        </div>
                     </div>

                     <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="text-center">
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">RS Portion</p>
                           <p className="text-xs font-black text-indigo-600">{formatRupiah(sim.rsFee)}</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tax ({sim.taxRate}%)</p>
                           <p className="text-xs font-black text-rose-500">{formatRupiah(sim.taxAmount)}</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Efficiency</p>
                           <p className="text-xs font-black text-emerald-600">{(sim.netto / sim.tarif * 100).toFixed(1)}%</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Margin RS</p>
                           <p className="text-xs font-black text-slate-900">{sim.rsPercentage}%</p>
                        </div>
                     </div>
                  </motion.div>
               ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
