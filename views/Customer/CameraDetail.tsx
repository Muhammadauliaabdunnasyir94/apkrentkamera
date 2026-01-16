
import React, { useState, useEffect } from 'react';
import { Camera } from '../../types';
import { getSmartRecommendation } from '../../services/geminiService';

interface CameraDetailProps {
  camera: Camera;
  onBack: () => void;
  onRent: () => void;
}

const CameraDetail: React.FC<CameraDetailProps> = ({ camera, onBack, onRent }) => {
  const [aiInsight, setAiInsight] = useState('Memuat insight AI...');

  useEffect(() => {
    getSmartRecommendation(camera.name).then(setAiInsight);
  }, [camera.name]);

  return (
    <div className="min-h-screen bg-dark pb-32">
      <div className="relative h-[400px]">
        <img src={camera.image} alt={camera.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-dark"></div>
        <div className="absolute top-6 left-4 flex items-center justify-between w-[calc(100%-32px)]">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-md">
            <span className="material-symbols-outlined">arrow_back_ios</span>
          </button>
          {/* Tombol Favorit Dihapus */}
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-10">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-3xl font-black">{camera.name}</h1>
          <span className="px-3 py-1 bg-green-500/20 text-green-500 text-[10px] font-bold rounded-full uppercase tracking-widest">Tersedia</span>
        </div>
        <p className="text-secondary text-sm mb-6">{camera.category} • {camera.stock} Unit Tersedia</p>

        {/* AI Insight Box */}
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6 flex gap-3 items-start">
          <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
          <div>
            <p className="text-[10px] font-bold text-primary uppercase mb-1">AI Recommendation</p>
            <p className="text-xs text-slate-300 leading-relaxed italic">"{aiInsight}"</p>
          </div>
        </div>

        <div className="bg-surface border border-white/5 rounded-2xl p-4 flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-white">verified</span>
            </div>
            <div>
              <p className="text-sm font-bold">Garansi Terjamin</p>
              <p className="text-[10px] text-secondary">Produk dicek sebelum dikirim</p>
            </div>
          </div>
          <p className="text-primary text-xl font-black">Rp {camera.pricePerDay / 1000}rb<span className="text-xs text-secondary font-normal">/hari</span></p>
        </div>

        <h3 className="text-lg font-bold mb-3">Deskripsi Produk</h3>
        <p className="text-sm text-secondary leading-relaxed mb-8">{camera.description}</p>

        <h3 className="text-lg font-bold mb-4">Spesifikasi Teknis</h3>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {Object.entries(camera.specs).map(([key, val]) => (
            <div key={key} className="p-3 bg-surface rounded-xl border border-white/5">
              <p className="text-[10px] text-secondary uppercase font-bold mb-1">{key}</p>
              <p className="text-xs font-bold">{val}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-dark/95 backdrop-blur-xl border-t border-white/10 z-50">
        <div className="flex items-center justify-between gap-6 max-w-lg mx-auto">
          <div className="flex-1">
            <p className="text-[10px] text-secondary font-bold uppercase">Mulai Dari</p>
            <p className="text-xl font-black">Rp {camera.pricePerDay.toLocaleString('id-ID')}</p>
          </div>
          <button 
            onClick={onRent}
            className="flex-[2] h-14 bg-primary rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            Sewa Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraDetail;
