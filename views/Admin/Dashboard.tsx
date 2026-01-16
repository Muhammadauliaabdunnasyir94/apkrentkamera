
import React, { useState } from 'react';
import { Order, Camera, StockLog } from '../../types';

interface AdminDashboardProps {
  orders: Order[];
  cameras: Camera[];
  onUpdateOrders: (orders: Order[]) => void;
  onManageCatalog: () => void;
  onLogout: () => void;
  onLog: (log: Omit<StockLog, 'id' | 'timestamp'>) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ orders, cameras, onUpdateOrders, onManageCatalog, onLogout, onLog }) => {
  const [showMonitoring, setShowMonitoring] = useState(false);

  const updateStatus = (orderId: string, status: Order['status']) => {
    onUpdateOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const logStockIssue = (camera: Camera, type: StockLog['type']) => {
    const qty = 1;
    const note = type === 'OUT_REPAIR' ? 'Kamera perlu perbaikan sensor' : 'Dijual permanen (unit lama)';
    onLog({
      cameraId: camera.id,
      cameraName: camera.name,
      type,
      quantity: qty,
      note,
      adminName: 'Admin Operasional'
    });
    alert(`Berhasil mencatat ${camera.name} sebagai ${type === 'OUT_REPAIR' ? 'Perbaikan' : 'Terjual'}`);
  };

  return (
    <div className="min-h-screen bg-dark pb-24">
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
            <img src="https://picsum.photos/seed/admin/100" alt="Admin" />
          </div>
          <div>
            <p className="text-[10px] text-secondary">Operational Admin</p>
            <h2 className="font-bold">Halo, Pak Admin!</h2>
          </div>
        </div>
        <button onClick={onLogout} className="p-2 rounded-full text-rose-500 hover:bg-rose-500/10 transition-colors"><span className="material-symbols-outlined">logout</span></button>
      </header>

      <main className="p-4 space-y-6">
        {/* Quick Stats */}
        <section className="grid grid-cols-2 gap-3">
          <div className="bg-surface p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-2 text-primary mb-2">
              <span className="material-symbols-outlined text-sm">pending_actions</span>
              <span className="text-[10px] font-bold uppercase">Menunggu</span>
            </div>
            <p className="text-2xl font-black">{orders.filter(o => o.status === 'Pending').length}</p>
          </div>
          <div onClick={onManageCatalog} className="bg-surface p-4 rounded-2xl border border-white/5 cursor-pointer hover:border-primary/30 transition-all">
            <div className="flex items-center gap-2 text-primary mb-2">
              <span className="material-symbols-outlined text-sm">edit_square</span>
              <span className="text-[10px] font-bold uppercase">Update Harga</span>
            </div>
            <p className="text-2xl font-black">Edit →</p>
          </div>
        </section>

        {/* Orders Flow */}
        <section>
          <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">Monitor Pesanan & COD</h3>
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-surface rounded-2xl p-4 border border-white/5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                        order.status === 'Pending' ? 'bg-amber-500/20 text-amber-500' : 
                        order.status === 'Shipping' ? 'bg-blue-500/20 text-blue-500' : 
                        order.status === 'Rented' ? 'bg-primary/20 text-primary' : 'bg-emerald-500/20 text-emerald-500'
                      }`}>
                        {order.status}
                      </span>
                      {order.method === 'COD' && <span className="text-[8px] font-bold text-blue-400 bg-blue-400/10 px-1 rounded">COD</span>}
                    </div>
                    <h4 className="font-bold">{order.cameraName}</h4>
                    <p className="text-xs text-secondary">Order ID: {order.id}</p>
                  </div>
                  <p className="text-primary font-bold">Rp {order.totalPrice.toLocaleString('id-ID')}</p>
                </div>

                <div className="flex gap-2">
                  {order.status === 'Pending' && (
                    <button onClick={() => updateStatus(order.id, 'Rented')} className="flex-1 h-10 bg-primary rounded-lg text-xs font-bold">Terima Pesanan</button>
                  )}
                  {order.method === 'COD' && order.status === 'Rented' && (
                    <button onClick={() => updateStatus(order.id, 'Shipping')} className="flex-1 h-10 bg-blue-600 rounded-lg text-xs font-bold flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-sm">local_shipping</span> Kirim COD
                    </button>
                  )}
                  {order.status === 'Shipping' && (
                    <button onClick={() => updateStatus(order.id, 'Completed')} className="flex-1 h-10 bg-emerald-600 rounded-lg text-xs font-bold">Selesai COD</button>
                  )}
                  {order.status === 'Rented' && order.method === 'Pickup' && (
                    <button onClick={() => updateStatus(order.id, 'Completed')} className="flex-1 h-10 bg-emerald-600 rounded-lg text-xs font-bold">Unit Kembali</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Monitoring Stok Section */}
        <section className="bg-surface rounded-2xl p-5 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold">Monitoring Stok & Rusak</h3>
            <button onClick={() => setShowMonitoring(!showMonitoring)} className="text-[10px] text-primary font-bold uppercase">
              {showMonitoring ? 'Tutup' : 'Catat Barang Keluar'}
            </button>
          </div>

          {showMonitoring && (
            <div className="space-y-3 mb-4 animate-in slide-in-from-top duration-300">
               <p className="text-[10px] text-secondary italic">Pilih unit untuk mencatat kerusakan atau penjualan aset permanen.</p>
               <div className="max-h-40 overflow-y-auto space-y-2 pr-2">
                 {cameras.slice(0, 5).map(cam => (
                   <div key={cam.id} className="flex items-center justify-between bg-dark p-2 rounded-lg">
                      <span className="text-xs font-medium">{cam.name}</span>
                      <div className="flex gap-2">
                        <button onClick={() => logStockIssue(cam, 'OUT_REPAIR')} className="p-1 px-2 bg-amber-500/20 text-amber-500 text-[8px] rounded font-bold">REPAIR</button>
                        <button onClick={() => logStockIssue(cam, 'OUT_SOLD')} className="p-1 px-2 bg-rose-500/20 text-rose-500 text-[8px] rounded font-bold">JUAL</button>
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-500"><span className="material-symbols-outlined">warning</span></div>
              <div>
                <p className="text-xs font-bold">Peringatan Stok Rendah</p>
                <p className="text-[10px] text-secondary">Nikon D850 sisa 2 unit</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-dark/95 border-t border-white/10 flex justify-around items-center px-6 z-50">
        <div className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined fill-icon">dashboard</span>
          <span className="text-[10px] font-bold">Beranda</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-secondary">
          <span className="material-symbols-outlined">inventory</span>
          <span className="text-[10px] font-medium">Katalog</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-secondary">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px] font-medium">Toko</span>
        </div>
      </nav>
    </div>
  );
};

export default AdminDashboard;
