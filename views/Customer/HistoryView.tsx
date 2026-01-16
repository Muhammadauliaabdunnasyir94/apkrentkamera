
import React from 'react';
import { Order } from '../../types';

interface HistoryViewProps {
  orders: Order[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ orders }) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="px-4 mb-6">
        <h3 className="text-sm font-bold uppercase text-secondary tracking-widest mb-4">Riwayat Penyewaan</h3>
        
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-secondary opacity-40">
            <span className="material-symbols-outlined text-6xl mb-4">history</span>
            <p className="font-bold">Belum ada riwayat sewa</p>
            <p className="text-xs mt-1">Sewa kamera pertamamu hari ini!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-surface border border-white/5 rounded-2xl p-4 shadow-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[10px] font-bold text-secondary uppercase tracking-tighter mb-1">ID: {order.id}</p>
                    <h4 className="font-bold text-sm leading-tight">{order.cameraName}</h4>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                    order.status === 'Pending' ? 'bg-amber-500/20 text-amber-500' : 
                    order.status === 'Shipping' ? 'bg-blue-500/20 text-blue-500' : 
                    order.status === 'Rented' ? 'bg-primary/20 text-primary' : 'bg-emerald-500/20 text-emerald-500'
                  }`}>
                    {order.status === 'Shipping' ? 'Sedang Dikirim' : 
                     order.status === 'Rented' ? 'Sedang Disewa' : 
                     order.status === 'Completed' ? 'Selesai' : 'Diproses'}
                  </span>
                </div>

                <div className="flex items-center gap-4 py-3 border-y border-white/5 mb-3">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-secondary font-bold uppercase">Mulai</span>
                    <span className="text-[11px] font-bold">{formatDate(order.startDate)}</span>
                  </div>
                  <div className="h-4 w-[1px] bg-white/10"></div>
                  <div className="flex flex-col">
                    <span className="text-[8px] text-secondary font-bold uppercase">Sampai</span>
                    <span className="text-[11px] font-bold">{formatDate(order.endDate)}</span>
                  </div>
                  <div className="ml-auto text-right">
                    <span className="text-[8px] text-secondary font-bold uppercase">Bayar: {order.paymentMethod === 'E-Wallet' ? 'E-Wallet' : order.paymentMethod}</span>
                    <p className="text-[10px] font-bold flex items-center justify-end gap-1">
                      <span className="material-symbols-outlined text-xs text-primary">
                        {order.method === 'COD' ? 'local_shipping' : 'storefront'}
                      </span>
                      {order.method}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-[10px] text-secondary">{order.duration} Hari Sewa</p>
                  <p className="text-sm font-black text-primary">Rp {order.totalPrice.toLocaleString('id-ID')}</p>
                </div>

                {order.address && order.method === 'COD' && (
                   <div className="mt-3 pt-3 border-t border-white/5 flex gap-2">
                     <span className="material-symbols-outlined text-sm text-secondary">location_on</span>
                     <p className="text-[9px] text-secondary italic line-clamp-1">{order.address}</p>
                   </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryView;
