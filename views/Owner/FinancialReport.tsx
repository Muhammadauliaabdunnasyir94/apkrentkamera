
import React from 'react';
import { Transaction } from '../../types';

interface FinancialReportProps {
  transactions: Transaction[];
  onBack: () => void;
}

const FinancialReport: React.FC<FinancialReportProps> = ({ transactions, onBack }) => {
  return (
    <div className="min-h-screen bg-dark pb-10">
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md p-4 border-b border-white/5 flex items-center gap-4">
        <button onClick={onBack} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
        <h1 className="text-lg font-bold">Laporan Keuangan & Audit</h1>
      </header>

      <main className="p-4 space-y-6">
        {/* KPI Summary */}
        <section className="bg-surface rounded-2xl p-5 border border-white/5">
           <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-secondary text-xs font-bold uppercase tracking-wider mb-1">Total Laba Bersih</p>
                <p className="text-3xl font-black">Rp 32.450.000</p>
              </div>
              <span className="text-emerald-500 text-xs font-bold">+15.2%</span>
           </div>
           <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div>
                <p className="text-[10px] text-secondary font-bold uppercase mb-1">Pendapatan</p>
                <p className="text-sm font-bold">Rp 45.250k</p>
              </div>
              <div className="border-l border-white/5 pl-4">
                <p className="text-[10px] text-secondary font-bold uppercase mb-1">Pengeluaran</p>
                <p className="text-sm font-bold">Rp 12.800k</p>
              </div>
           </div>
        </section>

        {/* List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-secondary">Rincian Transaksi</h3>
            <span className="material-symbols-outlined text-secondary">filter_list</span>
          </div>
          <div className="space-y-1 bg-surface rounded-2xl overflow-hidden border border-white/5">
            {transactions.map(tr => (
              <div key={tr.id} className="flex items-center justify-between p-4 bg-surface hover:bg-white/5 transition-colors border-b border-white/5 last:border-none">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tr.type === 'Income' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                    <span className="material-symbols-outlined">{tr.type === 'Income' ? 'payments' : 'build'}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{tr.title}</p>
                    <p className="text-[10px] text-secondary">{tr.date} • {tr.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${tr.type === 'Income' ? 'text-emerald-500' : 'text-white'}`}>
                    {tr.type === 'Income' ? '+' : '-'}Rp {tr.amount.toLocaleString('id-ID')}
                  </p>
                  <p className="text-[8px] text-secondary font-bold uppercase tracking-widest">Sukses</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <button className="w-full h-14 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
          <span className="material-symbols-outlined">picture_as_pdf</span>
          Unduh Laporan PDF Lengkap
        </button>
      </main>
    </div>
  );
};

export default FinancialReport;
