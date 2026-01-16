
import React, { useState } from 'react';
import { User, PaymentMethod } from '../../types';

interface ProfileViewProps {
  user: User;
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
}

type SubView = 'main' | 'personal' | 'addresses' | 'security' | 'payments';

const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout, onUpdateUser }) => {
  const [activeSubView, setActiveSubView] = useState<SubView>('main');
  
  // Local states for editing
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editPhone, setEditPhone] = useState(user.phoneNumber || '');
  const [editAddresses, setEditAddresses] = useState<string[]>(user.addresses || []);
  const [newAddress, setNewAddress] = useState('');
  
  const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' });

  // Payment states
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(user.paymentMethods || []);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [newPayment, setNewPayment] = useState({ type: 'E-Wallet' as const, provider: 'OVO', accountNumber: '' });

  const stats = {
    memberStatus: 'Gold Member',
    totalRentals: user.role === 'CUSTOMER' ? 0 : 12,
    points: 100,
  };

  const menuItems = [
    { icon: 'person', label: 'Informasi Pribadi', sub: 'Nama, Email, No. HP', view: 'personal' as SubView },
    { icon: 'location_on', label: 'Daftar Alamat', sub: 'Alamat Pengiriman COD', view: 'addresses' as SubView },
    { icon: 'security', label: 'Keamanan Akun', sub: 'Kata Sandi, Autentikasi', view: 'security' as SubView },
    { icon: 'payments', label: 'Metode Pembayaran', sub: 'E-Wallet, Cash, Transfer', view: 'payments' as SubView },
    { icon: 'help', label: 'Pusat Bantuan', sub: 'FAQ, Chat Support', view: 'main' as SubView },
    { icon: 'info', label: 'Tentang LensRent Pro', sub: 'Versi 2.4.0', view: 'main' as SubView },
  ];

  const handleSavePersonal = () => {
    onUpdateUser({
      ...user,
      name: editName,
      email: editEmail,
      phoneNumber: editPhone
    });
    setActiveSubView('main');
  };

  const handleAddAddress = () => {
    if (newAddress.trim()) {
      const updated = [...editAddresses, newAddress.trim()];
      setEditAddresses(updated);
      onUpdateUser({ ...user, addresses: updated });
      setNewAddress('');
    }
  };

  const handleRemoveAddress = (index: number) => {
    const updated = editAddresses.filter((_, i) => i !== index);
    setEditAddresses(updated);
    onUpdateUser({ ...user, addresses: updated });
  };

  const handleUpdatePassword = () => {
    if (passwords.new !== passwords.confirm) {
      alert('Konfirmasi kata sandi tidak cocok!');
      return;
    }
    alert('Kata sandi berhasil diperbarui secara lokal (Simulasi)');
    setPasswords({ old: '', new: '', confirm: '' });
    setActiveSubView('main');
  };

  const handleAddPayment = () => {
    if (newPayment.type === 'E-Wallet' && !newPayment.accountNumber) {
      alert('Nomor akun e-wallet wajib diisi');
      return;
    }
    const updated: PaymentMethod[] = [
      ...paymentMethods,
      {
        id: `pm-${Date.now()}`,
        type: newPayment.type,
        provider: newPayment.provider,
        accountNumber: newPayment.accountNumber,
        isDefault: paymentMethods.length === 0
      }
    ];
    setPaymentMethods(updated);
    onUpdateUser({ ...user, paymentMethods: updated });
    setShowAddPayment(false);
    setNewPayment({ type: 'E-Wallet', provider: 'OVO', accountNumber: '' });
  };

  const handleRemovePayment = (id: string) => {
    const updated = paymentMethods.filter(pm => pm.id !== id);
    setPaymentMethods(updated);
    onUpdateUser({ ...user, paymentMethods: updated });
  };

  const handleSetDefaultPayment = (id: string) => {
    const updated = paymentMethods.map(pm => ({
      ...pm,
      isDefault: pm.id === id
    }));
    setPaymentMethods(updated);
    onUpdateUser({ ...user, paymentMethods: updated });
  };

  if (activeSubView === 'personal') {
    return (
      <div className="animate-in slide-in-from-right duration-300 px-4 pb-10">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => setActiveSubView('main')} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
          <h3 className="text-lg font-bold">Informasi Pribadi</h3>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Nama Lengkap</label>
            <input 
              type="text" 
              className="w-full h-14 bg-surface border border-white/10 rounded-2xl px-4 text-sm font-bold focus:border-primary transition-all"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Alamat Email</label>
            <input 
              type="email" 
              className="w-full h-14 bg-surface border border-white/10 rounded-2xl px-4 text-sm font-bold focus:border-primary transition-all"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Nomor Handphone</label>
            <input 
              type="tel" 
              className="w-full h-14 bg-surface border border-white/10 rounded-2xl px-4 text-sm font-bold focus:border-primary transition-all"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
            />
          </div>
          <button 
            onClick={handleSavePersonal}
            className="w-full h-14 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all mt-4"
          >
            Simpan Perubahan
          </button>
        </div>
      </div>
    );
  }

  if (activeSubView === 'addresses') {
    return (
      <div className="animate-in slide-in-from-right duration-300 px-4 pb-10">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => setActiveSubView('main')} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
          <h3 className="text-lg font-bold">Daftar Alamat</h3>
        </div>

        <div className="space-y-4 mb-8">
          {editAddresses.map((addr, idx) => (
            <div key={idx} className="bg-surface rounded-2xl p-4 border border-white/5 flex justify-between items-start gap-4">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5">location_on</span>
                <p className="text-xs leading-relaxed text-slate-200">{addr}</p>
              </div>
              <button onClick={() => handleRemoveAddress(idx)} className="text-rose-500 hover:bg-rose-500/10 p-1 rounded">
                <span className="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>
          ))}
          {editAddresses.length === 0 && (
            <p className="text-center py-10 text-xs text-secondary italic">Belum ada alamat tersimpan</p>
          )}
        </div>

        <div className="bg-surface/50 p-5 rounded-3xl border border-dashed border-white/10">
          <h4 className="text-xs font-bold uppercase tracking-widest text-secondary mb-3 ml-1">Tambah Alamat Baru</h4>
          <textarea 
            className="w-full h-24 bg-surface border border-white/10 rounded-2xl p-4 text-xs resize-none mb-4 focus:border-primary transition-all"
            placeholder="Masukkan alamat lengkap..."
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
          />
          <button 
            onClick={handleAddAddress}
            disabled={!newAddress.trim()}
            className="w-full h-12 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold border border-white/10 transition-all disabled:opacity-30"
          >
            Tambahkan Alamat
          </button>
        </div>
      </div>
    );
  }

  if (activeSubView === 'security') {
    return (
      <div className="animate-in slide-in-from-right duration-300 px-4 pb-10">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => setActiveSubView('main')} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
          <h3 className="text-lg font-bold">Keamanan Akun</h3>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Kata Sandi Saat Ini</label>
            <input 
              type="password" 
              className="w-full h-14 bg-surface border border-white/10 rounded-2xl px-4 text-sm focus:border-primary transition-all"
              placeholder="••••••••"
              value={passwords.old}
              onChange={(e) => setPasswords({...passwords, old: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Kata Sandi Baru</label>
            <input 
              type="password" 
              className="w-full h-14 bg-surface border border-white/10 rounded-2xl px-4 text-sm focus:border-primary transition-all"
              placeholder="••••••••"
              value={passwords.new}
              onChange={(e) => setPasswords({...passwords, new: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Konfirmasi Kata Sandi Baru</label>
            <input 
              type="password" 
              className="w-full h-14 bg-surface border border-white/10 rounded-2xl px-4 text-sm focus:border-primary transition-all"
              placeholder="••••••••"
              value={passwords.confirm}
              onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
            />
          </div>
          <button 
            onClick={handleUpdatePassword}
            className="w-full h-14 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all mt-4"
          >
            Update Kata Sandi
          </button>
        </div>
      </div>
    );
  }

  if (activeSubView === 'payments') {
    return (
      <div className="animate-in slide-in-from-right duration-300 px-4 pb-10">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => setActiveSubView('main')} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
          <h3 className="text-lg font-bold">Metode Pembayaran</h3>
        </div>

        <div className="space-y-4 mb-8">
          <h4 className="text-[10px] font-bold text-secondary uppercase tracking-widest ml-1">Metode Tersimpan</h4>
          {paymentMethods.map((pm) => (
            <div key={pm.id} className="bg-surface rounded-2xl p-4 border border-white/5 flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${pm.type === 'Cash' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-primary/10 text-primary'}`}>
                  <span className="material-symbols-outlined">{pm.type === 'Cash' ? 'payments' : 'account_balance_wallet'}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold">{pm.type === 'Cash' ? 'Cash / Tunai' : pm.provider}</p>
                    {pm.isDefault && <span className="text-[8px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-bold uppercase">Utama</span>}
                  </div>
                  {pm.type !== 'Cash' && <p className="text-[10px] text-secondary">{pm.accountNumber}</p>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!pm.isDefault && (
                  <button onClick={() => handleSetDefaultPayment(pm.id)} className="text-[10px] font-bold text-secondary hover:text-primary p-2">Set Utama</button>
                )}
                {pm.type !== 'Cash' && (
                  <button onClick={() => handleRemovePayment(pm.id)} className="text-rose-500 p-2 hover:bg-rose-500/10 rounded-full">
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {!showAddPayment ? (
          <button 
            onClick={() => setShowAddPayment(true)}
            className="w-full h-14 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center gap-3 text-secondary font-bold hover:bg-white/5 transition-all"
          >
            <span className="material-symbols-outlined">add_circle</span>
            Tambah E-Wallet Baru
          </button>
        ) : (
          <div className="bg-surface p-5 rounded-3xl border border-white/10 animate-in slide-in-from-top duration-300">
            <div className="flex justify-between items-center mb-6">
               <h4 className="text-sm font-bold">Tambah E-Wallet</h4>
               <button onClick={() => setShowAddPayment(false)} className="text-secondary"><span className="material-symbols-outlined">close</span></button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-secondary uppercase ml-1">Pilih Provider</label>
                <select 
                  className="w-full h-12 bg-dark border border-white/10 rounded-xl px-4 text-xs font-bold outline-none focus:border-primary transition-all"
                  value={newPayment.provider}
                  onChange={(e) => setNewPayment({...newPayment, provider: e.target.value})}
                >
                  <option value="GoPay">GoPay</option>
                  <option value="OVO">OVO</option>
                  <option value="Dana">Dana</option>
                  <option value="ShopeePay">ShopeePay</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-secondary uppercase ml-1">Nomor Akun / HP</label>
                <input 
                  type="tel" 
                  placeholder="0812xxxx"
                  className="w-full h-12 bg-dark border border-white/10 rounded-xl px-4 text-xs font-bold outline-none focus:border-primary transition-all"
                  value={newPayment.accountNumber}
                  onChange={(e) => setNewPayment({...newPayment, accountNumber: e.target.value})}
                />
              </div>
              <button 
                onClick={handleAddPayment}
                className="w-full h-12 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 mt-2 active:scale-95 transition-all"
              >
                Simpan Metode
              </button>
            </div>
          </div>
        )}
        
        <div className="mt-8 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex gap-3">
          <span className="material-symbols-outlined text-emerald-500">info</span>
          <p className="text-[10px] text-slate-300 leading-relaxed italic">
            Pembayaran dengan <b>Cash / Tunai</b> dapat dilakukan langsung di toko saat pengambilan unit atau saat kurir tiba untuk metode COD.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="px-4">
        {/* Profile Card */}
        <div className="bg-surface rounded-3xl p-6 border border-white/5 shadow-xl mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          
          <div className="flex items-center gap-5 relative z-10">
            <div className="w-20 h-20 rounded-2xl border-2 border-primary overflow-hidden shadow-lg shadow-primary/20">
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold">{user.name}</h3>
                <span className="material-symbols-outlined text-primary text-sm fill-icon">verified</span>
              </div>
              <p className="text-xs text-secondary mb-2">{user.email}</p>
              <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-bold rounded-full uppercase tracking-widest border border-amber-500/20">
                {stats.memberStatus}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5">
            <div>
              <p className="text-[10px] text-secondary font-bold uppercase tracking-wider mb-1">Total Sewa</p>
              <p className="text-lg font-black">{stats.totalRentals} <span className="text-[10px] font-normal text-secondary">Unit</span></p>
            </div>
            <div className="border-l border-white/5 pl-4">
              <p className="text-[10px] text-secondary font-bold uppercase tracking-wider mb-1">Poin Loyalitas</p>
              <p className="text-lg font-black text-primary">{stats.points.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Menu List */}
        <div className="space-y-3">
          <h4 className="text-[10px] font-bold text-secondary uppercase tracking-widest ml-1 mb-2">Pengaturan Akun</h4>
          {menuItems.map((item, idx) => (
            <button 
              key={idx} 
              onClick={() => item.view !== 'main' && setActiveSubView(item.view)}
              className="w-full bg-surface hover:bg-white/5 border border-white/5 rounded-2xl p-4 flex items-center justify-between transition-all group active:scale-[0.98]"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-secondary group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold">{item.label}</p>
                  <p className="text-[10px] text-secondary">{item.sub}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button 
          onClick={onLogout}
          className="w-full h-14 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl font-bold flex items-center justify-center gap-3 mt-8 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined">logout</span>
          Keluar dari Akun
        </button>

        <p className="text-center text-[10px] text-secondary mt-8 mb-4">
          LensRent Pro v2.4.0 • Terdaftar sejak {user.joinDate}
        </p>
      </div>
    </div>
  );
};

export default ProfileView;
