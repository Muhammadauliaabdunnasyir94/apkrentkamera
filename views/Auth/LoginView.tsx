
import React, { useState } from 'react';
import { UserRole, User } from '../../types';

interface LoginViewProps {
  onLogin: (user: User) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (role: UserRole) => {
    // Validasi sederhana
    if (!email) {
      alert('Email wajib diisi');
      return;
    }

    const userData: User = {
      name: isLogin ? (role === UserRole.CUSTOMER ? 'Customer' : role === UserRole.ADMIN ? 'Admin Toko' : 'Owner Bisnis') : (name || 'Fotografer Baru'),
      email: email,
      role: role,
      avatar: `https://picsum.photos/seed/${email}/200`,
      joinDate: new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date())
    };

    onLogin(userData);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Hero */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-black/80 z-10"></div>
        <div className="w-full h-full bg-center bg-cover" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80")' }}></div>
      </div>

      <div className="relative z-20 w-full max-w-[420px] px-6 py-8 flex flex-col h-screen justify-between overflow-y-auto">
        <div className="pt-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30 ios-blur">
              <span className="material-symbols-outlined text-primary text-5xl fill-icon">photo_camera</span>
            </div>
          </div>
          <h1 className="text-white text-3xl font-bold tracking-tight mb-2">LensRent Pro</h1>
          <p className="text-secondary text-sm">{isLogin ? 'Sewa perlengkapan pro dalam genggaman' : 'Bergabunglah dengan komunitas fotografer kami'}</p>
        </div>

        <div className="flex-1 flex flex-col justify-center space-y-4">
          <div className="flex bg-white/5 p-1 rounded-xl ios-blur mb-2">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-primary text-white shadow-lg' : 'text-secondary'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-primary text-white shadow-lg' : 'text-secondary'}`}
            >
              Registrasi
            </button>
          </div>

          {!isLogin && (
            <div>
              <p className="text-sm font-medium mb-2 ml-1">Nama Lengkap</p>
              <input 
                type="text" 
                className="w-full h-14 bg-surface/60 border border-slate-700 rounded-xl px-4 ios-blur focus:border-primary transition-all text-white" 
                placeholder="Fotografer Pro"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div>
            <p className="text-sm font-medium mb-2 ml-1">Email</p>
            <input 
              type="email" 
              className="w-full h-14 bg-surface/60 border border-slate-700 rounded-xl px-4 ios-blur focus:border-primary transition-all text-white" 
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <p className="text-sm font-medium mb-2 ml-1">Kata Sandi</p>
            <div className="relative">
              <input 
                type={showPass ? 'text' : 'password'} 
                className="w-full h-14 bg-surface/60 border border-slate-700 rounded-xl px-4 ios-blur focus:border-primary transition-all text-white" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button 
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary"
              >
                <span className="material-symbols-outlined">{showPass ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>

          {isLogin && (
            <div className="flex justify-end">
              <button className="text-secondary text-xs hover:text-primary transition-colors">Lupa Kata Sandi?</button>
            </div>
          )}

          <button 
            onClick={() => handleSubmit(UserRole.CUSTOMER)}
            className="w-full h-14 bg-primary rounded-xl font-bold text-lg shadow-lg shadow-primary/20 active:scale-95 transition-all text-white"
          >
            {isLogin ? 'Masuk Sekarang' : 'Daftar Sekarang'}
          </button>

          {isLogin && (
            <div className="flex items-center gap-4 py-2">
              <div className="h-[1px] flex-1 bg-white/10"></div>
              <span className="text-[10px] text-secondary font-bold uppercase tracking-widest">Atau Login Staf</span>
              <div className="h-[1px] flex-1 bg-white/10"></div>
            </div>
          )}

          {isLogin && (
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleSubmit(UserRole.ADMIN)}
                className="h-12 border border-slate-700 rounded-xl bg-white/5 text-xs font-bold hover:bg-white/10 transition-all text-white"
              >
                Admin
              </button>
              <button 
                onClick={() => handleSubmit(UserRole.OWNER)}
                className="h-12 border border-slate-700 rounded-xl bg-white/5 text-xs font-bold hover:bg-white/10 transition-all text-white"
              >
                Owner
              </button>
            </div>
          )}
        </div>

        <div className="pb-8 text-center">
          <p className="text-secondary text-xs">
            Dengan melanjutkan, Anda menyetujui <span className="text-white font-bold">Syarat & Ketentuan</span> kami.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
