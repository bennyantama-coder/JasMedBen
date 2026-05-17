import React from 'react';
import { motion } from 'motion/react';
import { 
  FileDown, 
  Search, 
  Filter, 
  Calendar, 
  Download, 
  Printer, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  History,
  ClipboardList
} from 'lucide-react';
import { useDataStore } from '../store/dataStore';
import { formatRupiah, cn, formatDate } from '../lib/utils';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function Recap() {
  const { fees } = useDataStore();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedMonth, setSelectedMonth] = React.useState('2026-05');

  const filteredFees = fees.filter(f => 
    f.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.actionName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalBruto = filteredFees.reduce((sum, f) => sum + f.bruto, 0);
  const totalNetto = filteredFees.reduce((sum, f) => sum + f.netto, 0);
  const totalTax = filteredFees.reduce((sum, f) => sum + f.taxAmount, 0);

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredFees.map(f => ({
      Tanggal: f.date,
      Dokter: f.doctorName,
      Tindakan: f.actionName,
      Kategori: f.category,
      Tipe: f.type,
      Rate: f.rate,
      Qty: f.quantity,
      Bruto: f.bruto,
      Jasa_Dr: f.doctorFee,
      RS_Fee: f.rsFee,
      Pajak: f.taxAmount,
      Netto: f.netto,
      Note: f.notes
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Recap Jasa");
    XLSX.writeFile(wb, `Recap_MedShare_${selectedMonth}.xlsx`);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text(`Recapitulasi Jasa Medis - ${selectedMonth}`, 14, 15);
    (doc as any).autoTable({
      head: [['Tanggal', 'Dokter', 'Tindakan', 'Bruto', 'Netto']],
      body: filteredFees.map(f => [f.date, f.doctorName, f.actionName, formatRupiah(f.bruto), formatRupiah(f.netto)]),
      startY: 20,
    });
    doc.save(`Recap_MedShare_${selectedMonth}.pdf`);
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Rekapitulasi Jasa</h1>
          <p className="text-slate-500 font-semibold italic text-sm">Laporan komprehensif pembagian jasa medis dokter & rumah sakit.</p>
        </div>
        <div className="flex items-center gap-3">
           <button onClick={exportPDF} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">
              <Printer className="w-4 h-4" /> PDF
           </button>
           <button onClick={exportExcel} className="flex items-center gap-2 px-5 py-2.5 bg-medical-blue text-white rounded-xl shadow-lg shadow-blue-900/10 font-black text-xs medical-gradient hover:scale-105 transition-all uppercase tracking-widest">
              <Download className="w-5 h-5" /> EXCEL REPORT
           </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-none bg-white relative overflow-hidden group">
           <TrendingUp className="absolute -right-2 -bottom-2 w-24 h-24 text-slate-50 opacity-10 group-hover:scale-110 transition-transform" />
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Bruto Terpilih</p>
           <h3 className="text-2xl font-black text-slate-900">{formatRupiah(totalBruto)}</h3>
           <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold text-slate-400">
              <span>ESTIMASI KURS</span>
              <span className="text-slate-900 font-black">IDR / RUPIAH</span>
           </div>
        </div>
        <div className="glass-card p-6 border-none bg-white relative overflow-hidden group">
           <History className="absolute -right-2 -bottom-2 w-24 h-24 text-slate-50 opacity-10 group-hover:scale-110 transition-transform" />
           <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">Total Pajak (PPh 21)</p>
           <h3 className="text-2xl font-black text-slate-900">{formatRupiah(totalTax)}</h3>
           <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold text-slate-400">
              <span>PENDAPATAN NEGARA</span>
              <span className="text-amber-500 font-black">TERPOTONG</span>
           </div>
        </div>
        <div className="glass-card p-6 border-none bg-medical-blue text-white medical-gradient relative overflow-hidden group">
           <ClipboardList className="absolute -right-2 -bottom-2 w-24 h-24 text-white opacity-5 group-hover:scale-110 transition-transform" />
           <p className="text-[10px] font-black text-medical-cyan uppercase tracking-widest mb-1">Total Take Home Pay</p>
           <h3 className="text-2xl font-black">{formatRupiah(totalNetto)}</h3>
           <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-[10px] font-bold text-white/40">
              <span>BERSIH DOKTER</span>
              <span className="text-medical-cyan font-black">ACC FINANCE</span>
           </div>
        </div>
      </div>

      {/* Filter & Table */}
      <div className="glass-card border-none bg-white/40 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
           <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative group flex-1 md:w-80">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-medical-cyan transition-colors" />
                 <input 
                    type="text" 
                    placeholder="Search doctor or action..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-100/50 border-none rounded-xl outline-none font-bold text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
              <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-medical-blue">
                 <Filter className="w-5 h-5" />
              </button>
           </div>
           
           <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="flex items-center gap-2 bg-slate-100/50 px-4 py-2 rounded-xl">
                 <Calendar className="w-4 h-4 text-slate-400" />
                 <input 
                    type="month" 
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="bg-transparent border-none outline-none font-black text-sm text-slate-700" 
                 />
              </div>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left truncate">
            <thead>
               <tr className="bg-slate-200/30 border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Professional</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Action</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Bruto (x Qty)</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Jasa Dr</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Pajak</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">THP Netto</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               {filteredFees.map((fee) => (
                  <tr key={fee.id} className="group hover:bg-white transition-all cursor-default relative">
                     <td className="px-6 py-5 whitespace-nowrap">
                        <span className="text-xs font-black text-slate-900">{formatDate(fee.date)}</span>
                        <div className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">{new Date(fee.createdAt).toLocaleTimeString()}</div>
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 font-black text-xs">
                              {fee.doctorName.charAt(4)}
                           </div>
                           <span className="text-sm font-black text-slate-900 tracking-tight">{fee.doctorName}</span>
                        </div>
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-black text-slate-900">{fee.actionName}</div>
                        <div className="flex gap-2 mt-1">
                           <span className="text-[9px] font-black border border-slate-200 px-1.5 rounded uppercase tracking-widest text-slate-400">{fee.category}</span>
                           <span className="text-[9px] font-black border border-medical-cyan/30 text-medical-cyan px-1.5 rounded uppercase tracking-widest">{fee.type}</span>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="text-sm font-black text-slate-900">{formatRupiah(fee.bruto)}</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{fee.quantity}x {formatRupiah(fee.rate)}</div>
                     </td>
                     <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="text-sm font-black text-emerald-600">{formatRupiah(fee.doctorFee)}</div>
                        <div className="text-[10px] font-bold text-emerald-500/50 uppercase tracking-widest">Rate {fee.doctorPercentage}%</div>
                     </td>
                     <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="text-sm font-black text-rose-500">{formatRupiah(fee.taxAmount)}</div>
                        <div className="text-[10px] font-bold text-rose-300 uppercase tracking-widest">PPh {fee.taxRate * 100}%</div>
                     </td>
                     <td className="px-6 py-4 text-right whitespace-nowrap relative">
                        <div className="text-sm font-black text-medical-blue bg-medical-cyan/10 px-3 py-1 rounded-lg inline-block">{formatRupiah(fee.netto)}</div>
                     </td>
                  </tr>
               ))}
               {filteredFees.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-20 text-center">
                       <div className="flex flex-col items-center gap-4">
                          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-200">
                             <ClipboardList className="w-8 h-8" />
                          </div>
                          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs">Belum ada data rekapitulasi untuk periode ini</p>
                       </div>
                    </td>
                  </tr>
               )}
            </tbody>
            {filteredFees.length > 0 && (
               <tfoot>
                  <tr className="bg-slate-900 text-white medical-gradient">
                     <td colSpan={3} className="px-6 py-6 font-black uppercase tracking-widest">Total Akumulasi Page</td>
                     <td className="px-6 py-6 text-right font-black text-lg whitespace-nowrap">{formatRupiah(totalBruto)}</td>
                     <td className="px-6 py-6 text-right font-black text-lg whitespace-nowrap text-emerald-400">{formatRupiah(totalNetto + totalTax)}</td>
                     <td className="px-6 py-6 text-right font-black text-lg whitespace-nowrap text-rose-400">{formatRupiah(totalTax)}</td>
                     <td className="px-6 py-6 text-right font-black text-2xl whitespace-nowrap text-medical-cyan underline decoration-medical-cyan decoration-2 underline-offset-8">{formatRupiah(totalNetto)}</td>
                  </tr>
               </tfoot>
            )}
          </table>
        </div>

        <div className="p-6 flex items-center justify-end gap-3 glass-card rounded-none border-t border-slate-100 bg-white">
           <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><ChevronLeft className="w-5 h-5 text-slate-400" /></button>
           <span className="text-sm font-black text-slate-900 border border-slate-200 px-3 py-1 rounded-lg">1</span>
           <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><ChevronRight className="w-5 h-5 text-slate-400" /></button>
        </div>
      </div>
    </div>
  );
}
