
import React, { useState, useEffect } from 'react';
import { Transaction } from '../../types';
import { ResponsiveContainer, AreaChart, Area, Tooltip } from 'recharts';
import { getBusinessSummary } from '../../services/geminiService';

interface OwnerDashboardProps {
  transactions: Transaction[];
  onSeeReport: () => void;
  onSeeAudit: () => void;
  onManageAdmins: () => void;
  onLogout: () => void;
}

const OwnerDashboard: React.FC<OwnerDashboardProps> = ({ transactions, onSeeReport, onSeeAudit, onManageAdmins, onLogout }) => {
  const [aiSummary, setAiSummary] = useState('Menganalisis performa...');
  
  const totalIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);

  useEffect(() => {
    getBusinessSummary(totalIncome, transactions.length).then(setAiSummary);
  }, [totalIncome, transactions.length]);

  const chartData = [
    { name: 'Sen', value: 120 }, { name: 'Sel', value: 210 }, { name: 'Rab', value: 180 },
    { name: 'Kam', value: 290 }, { name: 'Jum', value: 240 }, { name: 'Sab', value: 450 }, { name: 'Min', value: 380 },
  ];

  return (
    <div className="min-h-screen bg-dark pb-24">
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
            <img src="https://picsum.photos/seed/owner/100" alt="Owner" />
          </div>
          <div>
            <p className="text-[10px] text-secondary">Owner Dashboard</p>
            <h2 className="font-bold text-lg">Pak Budi Hartono</h2>
          </div>
        </div>
        <button onClick={onLogout} className="p-2 rounded-full text-rose-500"><span className="material-symbols-outlined">logout</span></button>
      </header>

      <main className="p-4 space-y-6">
        {/* Financial Overview */}
        <section onClick={onSeeReport} className="bg-primary rounded-3xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden group cursor-pointer">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
           <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-1">Total Pendapatan</p>
           <h3 className="text-3xl font-black mb-4">Rp {totalIncome.toLocaleString('id-ID')}</h3>
           <div className="flex items-center gap-2 bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-md">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span className="text-[10px] font-bold">+12.5% vs Bulan Lalu</span>
           </div>
        </section>

        {/* AI Business Insights */}
        <section className="bg-surface rounded-2xl p-5 border border-white/5 relative">
           <div className="absolute -top-3 left-6 px-3 py-1 bg-primary rounded-full text-[8px] font-black uppercase tracking-widest">AI Analyst</div>
           <p className="text-xs text-secondary leading-relaxed italic">"{aiSummary}"</p>
        </section>

        {/* Chart Section */}
        <div className="bg-surface rounded-3xl p-6 border border-white/5">
           <h3 className="text-sm font-bold mb-6">Tren Penyewaan</h3>
           <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <Area type="monotone" dataKey="value" stroke="#137fec" strokeWidth={3} fill="#137fec33" />
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Audit & Settings Menu */}
        <section className="space-y-3">
           <button onClick={onSeeAudit} className="w-full h-16 bg-surface rounded-2xl flex items-center justify-between px-6 border border-white/5 hover:border-primary/50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined">history_edu</span></div>
                <div className="text-left">
                  <p className="text-sm font-bold">Audit Stok</p>
                  <p className="text-[10px] text-secondary">Riwayat barang masuk & keluar</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-secondary">chevron_right</span>
           </button>
           <button onClick={onManageAdmins} className="w-full h-16 bg-surface rounded-2xl flex items-center justify-between px-6 border border-white/5 hover:border-primary/50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center"><span className="material-symbols-outlined">manage_accounts</span></div>
                <div className="text-left">
                  <p className="text-sm font-bold">Pengaturan Akun</p>
                  <p className="text-[10px] text-secondary">Kelola akses admin toko</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-secondary">chevron_right</span>
           </button>
        </section>
      </main>
    </div>
  );
};

export default OwnerDashboard;
