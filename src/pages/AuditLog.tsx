import React from 'react';
import { motion } from 'motion/react';
import { 
  History, 
  Search, 
  Filter, 
  User, 
  Tag, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileCode,
  UserCog,
  Database
} from 'lucide-react';
import { useDataStore } from '../store/dataStore';
import { cn, formatDate } from '../lib/utils';

export default function AuditLog() {
  const { auditLogs } = useDataStore();
  const [searchTerm, setSearchTerm] = React.useState('');

  const logs = auditLogs.length > 0 ? auditLogs : [
    { id: '1', userId: 'u1', userName: 'Admin Finance', action: 'Update Tarif', entityType: 'TARIFF', entityId: 't1', timestamp: new Date().toISOString() },
    { id: '2', userId: 'u1', userName: 'Admin Finance', action: 'Input Jasa Baru', entityType: 'FEE', entityId: 'f1', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: '3', userId: 'u2', userName: 'System Root', action: 'Update Formula Operasi', entityType: 'SETTINGS', entityId: 's1', timestamp: new Date(Date.now() - 7200000).toISOString() },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'TARIFF': return <Tag className="w-4 h-4" />;
      case 'DOCTOR': return <UserCog className="w-4 h-4" />;
      case 'FEE': return <Database className="w-4 h-4" />;
      case 'SETTINGS': return <FileCode className="w-4 h-4" />;
      default: return <History className="w-4 h-4" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Audit Log System</h1>
          <p className="text-slate-500 font-semibold italic text-sm">Rekaman aktivitas dan riwayat perubahan data krusial dalam sistem.</p>
        </div>
        <div className="flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
           <button className="px-4 py-2 bg-slate-900 text-white rounded-lg font-black text-[10px] uppercase tracking-widest medical-gradient">Semua Log</button>
           <button className="px-4 py-2 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-600">Perubahan Tarif</button>
        </div>
      </div>

      <div className="glass-card p-4 border-none flex gap-4">
         <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
               type="text" 
               placeholder="Search by action, user, or entity..."
               className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl outline-none font-bold text-sm"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50">
            <Filter className="w-5 h-5" />
         </button>
      </div>

      <div className="relative space-y-12 before:absolute before:left-8 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100 mb-20">
         {logs.map((log, i) => (
            <motion.div 
               key={log.id}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.1 }}
               className="relative pl-24 group"
            >
               <div className="absolute left-0 top-0 w-16 h-16 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 group-hover:text-medical-cyan group-hover:border-medical-cyan/30 transition-all z-10 box-content">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center">
                    {getIcon(log.entityType)}
                  </div>
               </div>

               <div className="glass-card p-6 border-none hover:shadow-xl transition-all duration-500">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                     <div className="space-y-1">
                        <div className="flex items-center gap-2">
                           <span className="text-[10px] font-black text-white bg-medical-blue medical-gradient px-2 py-0.5 rounded uppercase tracking-widest">{log.entityType}</span>
                           <span className="text-xs font-bold text-slate-400 underline decoration-slate-200 underline-offset-4">ID: {log.entityId}</span>
                        </div>
                        <h4 className="text-xl font-black text-slate-900 tracking-tight">{log.action}</h4>
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                           <span className="flex items-center gap-1"><User className="w-3 h-3" /> {log.userName}</span>
                           <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(log.timestamp).toLocaleString()}</span>
                        </div>
                     </div>

                     <div className="flex items-center gap-3">
                        <div className="text-right hidden md:block">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Severity</p>
                           <div className="flex items-center gap-1 text-emerald-500 font-bold">
                              <ShieldCheck className="w-4 h-4" /> Secure
                           </div>
                        </div>
                        <button className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-medical-blue hover:text-white transition-all transform hover:rotate-12">
                           <ArrowRight className="w-5 h-5" />
                        </button>
                     </div>
                  </div>

                  {/* Sample Detailed Diff Section */}
                  <div className="mt-4 pt-4 border-t border-slate-50 hidden group-hover:block">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Change Summary</p>
                      <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs overflow-hidden">
                         <div className="text-rose-400">- baseRate: 15.000.000</div>
                         <div className="text-emerald-400">+ baseRate: 17.500.000</div>
                         <div className="text-white/40 mt-2">// Perubahan tarif disetujui oleh Direktur Keuangan</div>
                      </div>
                  </div>
               </div>
            </motion.div>
         ))}
      </div>
      
      {logs.length > 5 && (
        <div className="text-center">
           <button className="px-8 py-3 bg-white border border-slate-200 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-500 hover:text-medical-blue hover:border-medical-blue transition-all">
              Load More History
           </button>
        </div>
      )}
    </div>
  );
}
