
import React from 'react';
import { StockLog } from '../../types';

interface StockAuditProps {
  logs: StockLog[];
  onBack: () => void;
}

const StockAudit: React.FC<StockAuditProps> = ({ logs, onBack }) => {
  return (
    <div className="min-h-screen bg-dark">
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md p-4 border-b border-white/5 flex items-center gap-4">
        <button onClick={onBack} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
        <h1 className="text-lg font-bold">Audit Laporan Stok</h1>
      </header>

      <main className="p-4 space-y-4">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-secondary">
             <span className="material-symbols-outlined text-5xl mb-4 opacity-20">inventory_2</span>
             <p className="text-sm font-bold">Belum ada riwayat stok</p>
          </div>
        ) : (
          logs.map(log => (
            <div key={log.id} className="bg-surface rounded-2xl p-4 border border-white/5">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    log.type === 'IN' ? 'bg-emerald-500/20 text-emerald-500' : 
                    log.type === 'OUT_REPAIR' ? 'bg-amber-500/20 text-amber-500' : 'bg-rose-500/20 text-rose-500'
                  }`}>
                    {log.type === 'IN' ? '+' : '-'}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold">{log.cameraName}</h4>
                    <p className="text-[10px] text-secondary">{new Date(log.timestamp).toLocaleString('id-ID')}</p>
                  </div>
                </div>
                <span className="text-xs font-bold">{log.quantity} Unit</span>
              </div>
              <p className="text-[11px] text-slate-300 bg-dark/50 p-2 rounded-lg mb-2 italic">"{log.note}"</p>
              <div className="flex justify-between items-center text-[9px] text-secondary font-bold uppercase tracking-widest">
                <span>Logged by: {log.adminName}</span>
                <span className="text-primary">Verify →</span>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default StockAudit;
