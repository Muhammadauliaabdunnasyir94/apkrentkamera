
import React from 'react';
import { Camera } from '../../types';

interface CatalogManagementProps {
  cameras: Camera[];
  onBack: () => void;
  onUpdate: (cams: Camera[]) => void;
}

const CatalogManagement: React.FC<CatalogManagementProps> = ({ cameras, onBack, onUpdate }) => {
  const updatePrice = (id: string, price: number) => {
    onUpdate(cameras.map(c => c.id === id ? { ...c, pricePerDay: price } : c));
  };

  const updateStock = (id: string, stock: number) => {
    onUpdate(cameras.map(c => c.id === id ? { ...c, stock } : c));
  };

  return (
    <div className="min-h-screen bg-dark">
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md p-4 border-b border-white/5 flex items-center gap-4">
        <button onClick={onBack} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
        <h1 className="text-lg font-bold">Kelola Katalog & Harga</h1>
      </header>

      <main className="p-4 space-y-4">
        {cameras.map(cam => (
          <div key={cam.id} className="bg-surface rounded-2xl p-4 border border-white/5">
            <div className="flex gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-center bg-cover shrink-0" style={{ backgroundImage: `url(${cam.image})` }}></div>
              <div className="flex-1">
                <h4 className="font-bold">{cam.name}</h4>
                <p className="text-[10px] text-secondary">{cam.category}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-secondary font-bold uppercase mb-2">Harga Sewa / Hari</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-xs">Rp</span>
                  <input 
                    type="number" 
                    className="w-full h-10 bg-dark border border-white/10 rounded-lg pl-9 pr-2 text-sm"
                    value={cam.pricePerDay}
                    onChange={(e) => updatePrice(cam.id, parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
              <div>
                <p className="text-[10px] text-secondary font-bold uppercase mb-2">Stok Unit</p>
                <input 
                  type="number" 
                  className="w-full h-10 bg-dark border border-white/10 rounded-lg px-3 text-sm"
                  value={cam.stock}
                  onChange={(e) => updateStock(cam.id, parseInt(e.target.value) || 0)}
                />
              </div>
            </div>
          </div>
        ))}

        <button className="w-full h-14 bg-white/5 border-2 border-dashed border-slate-700 rounded-2xl text-secondary font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all mt-8">
          <span className="material-symbols-outlined">add_circle</span>
          Tambah Barang Masuk (Stok Baru)
        </button>
      </main>
    </div>
  );
};

export default CatalogManagement;
