import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Activity, 
  Calendar,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useDataStore } from '../store/dataStore';
import { formatRupiah } from '../lib/utils';

const data = [
  { name: 'Sen', total: 4500000 },
  { name: 'Sel', total: 5200000 },
  { name: 'Rab', total: 3800000 },
  { name: 'Kam', total: 6100000 },
  { name: 'Jum', total: 4900000 },
  { name: 'Sab', total: 7200000 },
  { name: 'Min', total: 3100000 },
];

const pieData = [
  { name: 'Rawat Jalan', value: 400 },
  { name: 'Rawat Inap', value: 300 },
  { name: 'Operasi', value: 200 },
  { name: 'ICU', value: 100 },
];

const COLORS = ['#0A192F', '#00D1FF', '#38BDF8', '#64748B'];

export default function Dashboard() {
  const { fees, doctors } = useDataStore();

  const totalBruto = fees.reduce((sum, f) => sum + f.bruto, 0) || 125000000;
  const totalNetto = fees.reduce((sum, f) => sum + f.netto, 0) || 45000000;
  const totalTax = fees.reduce((sum, f) => sum + f.taxAmount, 0) || 2250000;
  const patientCount = fees.length || 156;

  const stats = [
    { title: 'Total Bruto', value: formatRupiah(totalBruto), trend: '+12.5%', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Total Netto', value: formatRupiah(totalNetto), trend: '+8.2%', icon: TrendingUp, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { title: 'Total Pajak', value: formatRupiah(totalTax), trend: '+4.1%', icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Jumlah Pasien', value: patientCount.toString(), trend: '+5.4', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Halo, dr. Benny! 👋</h1>
          <p className="text-slate-500 font-medium">Laporan Jasa Medis Jantung & Pembuluh Darah • <strong>RSUD, RSI, RSKB</strong></p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-bold cursor-pointer hover:bg-slate-50 outline-none">
            <option>Semua Rumah Sakit</option>
            <option>RSUD (Rumah Sakit Umum Daerah)</option>
            <option>RSI (Rumah Sakit Islam)</option>
            <option>RSKB (RS Khusus Bedah)</option>
          </select>
          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold cursor-pointer hover:bg-slate-50 transition-colors">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Januari - Mei 2026</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group glass-card p-6 border-none hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500"
          >
            <div className="flex items-start justify-between">
              <div className={cn("p-3 rounded-2xl", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <div className="flex items-center gap-1 text-emerald-500 font-bold text-sm bg-emerald-50 px-2.5 py-1 rounded-full">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {stat.trend}
              </div>
            </div>
            <div className="mt-6">
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.title}</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1 tracking-tight">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8 border-none bg-white/40">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-900">Pemasukan Mingguan</h3>
              <p className="text-sm font-medium text-slate-500">Estimasi pendapatan kotor dalam 7 hari terakhir.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-medical-cyan" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bruto</span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D1FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00D1FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(value) => `${value / 1000000}jt`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0A192F', 
                    border: 'none', 
                    borderRadius: '16px', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                    color: '#fff'
                  }} 
                  itemStyle={{ color: '#00D1FF', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#00D1FF" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorTotal)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8 border-none bg-white/40">
          <h3 className="text-xl font-black text-slate-900 mb-2">Distribusi Jasa</h3>
          <p className="text-sm font-medium text-slate-500 mb-10">Persentase pendapatan per kategori layanan.</p>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    border: 'none'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total</p>
              <p className="text-lg font-black text-slate-900">100%</p>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            {pieData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-sm font-bold text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-black text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Doctors */}
        <div className="glass-card p-8 border-none overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900">Top Dokter</h3>
            <button className="text-sm font-bold text-medical-cyan hover:underline underline-offset-4 tracking-wide uppercase">Lihat Semua</button>
          </div>
          <div className="space-y-6">
            {[
              { name: 'Dr. Andi Pratama, Sp.A', revenue: 45000000, patient: 124, growth: 12 },
              { name: 'Dr. Siti Aminah, Sp.OG', revenue: 38200000, patient: 98, growth: -5 },
              { name: 'Dr. Budi Santoso, Sp.B', revenue: 29500000, patient: 76, growth: 8 },
            ].map((doc, i) => (
              <div key={doc.name} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-black text-lg ring-2 ring-transparent group-hover:ring-medical-cyan/20 group-hover:bg-cyan-50 group-hover:text-medical-cyan transition-all">
                    {doc.name.charAt(4)}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 tracking-tight">{doc.name}</h4>
                    <p className="text-xs font-semibold text-slate-500">{doc.patient} Pasien</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900">{formatRupiah(doc.revenue)}</p>
                  <p className={cn("text-xs font-bold flex items-center justify-end gap-1", doc.growth > 0 ? "text-emerald-500" : "text-rose-500")}>
                    {doc.growth > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {doc.growth}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card p-8 border-none">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900">Aktivitas Terkini</h3>
            <button className="text-sm font-bold text-medical-cyan hover:underline underline-offset-4 tracking-wide uppercase">Audit Log</button>
          </div>
          <div className="relative space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
            {[
              { user: 'Admin Finance', action: 'Input jasa medis baru', time: '5 menit yang lalu', entity: 'Dr. Andi Pratama' },
              { user: 'Admin IT', action: 'Update master tarif', time: '1 jam yang lalu', entity: 'Operasi Sectio' },
              { user: 'Manager', action: 'Export laporan bulanan', time: '3 jam yang lalu', entity: 'Mei 2026' },
            ].map((activity, i) => (
              <div key={i} className="relative pl-10 flex flex-col gap-1">
                <div className="absolute left-0 top-1.5 w-[24px] h-[24px] rounded-full bg-white border-4 border-medical-cyan shadow-sm z-10" />
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-slate-900 tracking-tight">{activity.user}</h4>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">{activity.time}</span>
                </div>
                <p className="text-xs font-medium text-slate-500">
                  {activity.action} untuk <span className="font-bold text-slate-700 underline underline-offset-2 decoration-medical-cyan/30">{activity.entity}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
