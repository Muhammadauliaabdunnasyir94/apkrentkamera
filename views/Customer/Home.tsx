
import React, { useState } from 'react';
import { Camera, Order, User } from '../../types';
import HistoryView from './HistoryView';
import ProfileView from './ProfileView';

interface CustomerHomeProps {
  currentUser: User;
  cameras: Camera[];
  orders: Order[];
  onSelect: (cam: Camera) => void;
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
}

const CustomerHome: React.FC<CustomerHomeProps> = ({ currentUser, cameras, orders, onSelect, onLogout, onUpdateUser }) => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'profile'>('home');

  const filteredCameras = selectedCategory === 'Semua' 
    ? cameras 
    : cameras.filter(cam => cam.category === selectedCategory);

  const categories = ['Semua', 'DSLR', 'Mirrorless', 'Lensa', 'Aksesoris'];

  return (
    <div className="min-h-screen bg-dark pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md px-4 pt-6 pb-2 flex items-center justify-between">
        <div>
          <p className="text-xs text-secondary">
            {activeTab === 'home' ? 'Selamat Datang,' : 
             activeTab === 'history' ? 'Aktivitas Kamu,' : 'Pengaturan Akun,'}
          </p>
          <h2 className="text-xl font-bold">
            {activeTab === 'home' ? `Halo, ${currentUser.name.split(' ')[0]}!` : 
             activeTab === 'history' ? 'Riwayat Sewa' : 'Profil Saya'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {activeTab === 'home' && (
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          )}
          <button onClick={onLogout} className="p-2 rounded-full hover:bg-white/10 text-rose-500 transition-colors">
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </header>

      {activeTab === 'home' ? (
        <>
          {/* Search */}
          <div className="px-4 py-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-secondary">search</span>
              <input 
                type="text" 
                placeholder="Cari kamera impianmu..." 
                className="w-full h-12 bg-surface rounded-xl pl-12 pr-4 border-none focus:ring-1 focus:ring-primary transition-all text-sm"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-3 px-4 pb-4 overflow-x-auto no-scrollbar scroll-smooth">
            {categories.map((cat) => (
              <button 
                key={cat} 
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                    : 'bg-surface text-secondary hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="px-4 grid grid-cols-2 gap-4 animate-in fade-in duration-500">
            {filteredCameras.map(cam => (
              <div 
                key={cam.id} 
                onClick={() => onSelect(cam)} 
                className="group cursor-pointer active:scale-95 transition-transform duration-200"
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-2 bg-surface shadow-md">
                  <img 
                    src={cam.image} 
                    alt={cam.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    loading="lazy"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur-sm rounded text-[8px] font-bold uppercase tracking-wider">
                    {cam.category}
                  </div>
                </div>
                <h3 className="font-bold text-sm line-clamp-1 group-hover:text-primary transition-colors">{cam.name}</h3>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-primary font-bold text-xs">
                    Rp {cam.pricePerDay / 1000}rb<span className="text-[10px] text-secondary font-normal">/hari</span>
                  </p>
                  <div className="flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-xs text-yellow-500 fill-icon">star</span>
                    <span className="text-[10px] text-secondary font-bold">{cam.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCameras.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-secondary">
              <span className="material-symbols-outlined text-5xl mb-2 opacity-20">inventory_2</span>
              <p className="text-sm font-medium">Belum ada unit di kategori ini</p>
            </div>
          )}
        </>
      ) : activeTab === 'history' ? (
        <HistoryView orders={orders} />
      ) : (
        <ProfileView user={currentUser} onLogout={onLogout} onUpdateUser={onUpdateUser} />
      )}

      {/* Navbar */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-dark/95 backdrop-blur-xl border-t border-white/10 flex justify-around items-center px-6 z-50">
        <div 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'home' ? 'text-primary' : 'text-secondary hover:text-primary'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === 'home' ? 'fill-icon' : ''}`}>home</span>
          <span className="text-[10px] font-bold">Beranda</span>
        </div>
        <div 
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'history' ? 'text-primary' : 'text-secondary hover:text-primary'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === 'history' ? 'fill-icon' : ''}`}>history</span>
          <span className="text-[10px] font-medium">Riwayat</span>
        </div>
        <div 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'profile' ? 'text-primary' : 'text-secondary hover:text-primary'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === 'profile' ? 'fill-icon' : ''}`}>person</span>
          <span className="text-[10px] font-medium">Profil</span>
        </div>
      </nav>
    </div>
  );
};

export default CustomerHome;
