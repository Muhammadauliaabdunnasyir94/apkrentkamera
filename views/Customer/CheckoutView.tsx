
import React, { useState, useEffect } from 'react';
import { Camera, Order } from '../../types';

interface CheckoutViewProps {
  camera: Camera;
  onConfirm: (order: Order) => void;
  onBack: () => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ camera, onConfirm, onBack }) => {
  const [days, setDays] = useState(1);
  const [startDateStr, setStartDateStr] = useState(new Date().toISOString().split('T')[0]);
  const [method, setMethod] = useState<'Pickup' | 'COD'>('Pickup');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'E-Wallet' | 'Transfer'>('Cash');
  const [customerEWallet, setCustomerEWallet] = useState<'DANA' | 'OVO' | 'GOPAY'>('DANA');
  const [customerNumber, setCustomerNumber] = useState('');
  const [address, setAddress] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  // Perhitungan Tanggal
  const startDate = new Date(startDateStr);
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + days);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  const subtotal = camera.pricePerDay * days;
  const serviceFee = 15000;
  const protectionFee = 25000;
  
  useEffect(() => {
    if (days >= 7) setDiscount(subtotal * 0.2);
    else if (days >= 3) setDiscount(subtotal * 0.1);
    else setDiscount(0);
  }, [days, subtotal]);

  const total = subtotal + serviceFee + protectionFee - discount;

  const handleConfirm = () => {
    if (method === 'COD' && !address.trim()) {
      alert('Mohon masukkan alamat pengiriman untuk metode COD');
      return;
    }

    if (paymentMethod === 'E-Wallet' && !customerNumber.trim()) {
      alert('Mohon masukkan nomor pengirim E-Wallet Anda');
      return;
    }

    setIsSuccess(true);
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
      customerId: 'CUST-CURRENT',
      cameraName: camera.name,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      duration: days,
      totalPrice: total,
      method: method,
      paymentMethod: paymentMethod,
      status: 'Pending',
      timestamp: Date.now(),
      address: method === 'COD' ? address : undefined
    };
    
    // Delay for aesthetic "processing" effect
    setTimeout(() => {
      onConfirm(newOrder);
    }, 2000);
  };

  const minDate = new Date().toISOString().split('T')[0];

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20">
          <span className="material-symbols-outlined text-5xl text-white">check_circle</span>
        </div>
        <h2 className="text-3xl font-black mb-2">Pesanan Berhasil!</h2>
        <p className="text-secondary text-sm mb-8 leading-relaxed">
          Terima kasih telah menyewa di LensRent Pro.<br/>Unit sedang kami siapkan untuk {method === 'Pickup' ? 'diambil' : 'dikirim'}.
        </p>
        <div className="w-full max-w-xs space-y-3">
          <div className="flex justify-between text-xs font-bold text-secondary uppercase tracking-widest border-b border-white/5 pb-2">
            <span>Metode</span>
            <span className="text-white">{method}</span>
          </div>
          <div className="flex justify-between text-xs font-bold text-secondary uppercase tracking-widest border-b border-white/5 pb-2">
            <span>Pembayaran</span>
            <span className="text-white">{paymentMethod === 'E-Wallet' ? `E-Wallet (${customerEWallet})` : paymentMethod}</span>
          </div>
          <div className="flex justify-between text-xs font-bold text-secondary uppercase tracking-widest">
            <span>Estimasi</span>
            <span className="text-white">{method === 'Pickup' ? '60 Menit' : '1-3 Jam'}</span>
          </div>
        </div>
        <div className="mt-12 w-full max-w-xs h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-primary animate-[shimmer_2s_infinite]"></div>
        </div>
        <p className="text-[10px] text-secondary mt-4">Mengalihkan ke beranda...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pb-32">
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md px-4 py-4 flex items-center gap-4 border-b border-white/5">
        <button onClick={onBack} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
        <h1 className="text-lg font-bold">Konfirmasi Penyewaan</h1>
      </header>

      <div className="p-4 space-y-6">
        {/* Selected Unit */}
        <div className="bg-surface rounded-2xl p-4 flex gap-4 border border-white/5">
          <div className="w-20 h-20 rounded-xl bg-center bg-cover shrink-0" style={{ backgroundImage: `url(${camera.image})` }}></div>
          <div className="flex-1">
            <p className="text-[10px] font-bold text-primary uppercase">Unit Kamera</p>
            <h2 className="font-bold leading-tight mb-1">{camera.name}</h2>
            <p className="text-xs text-secondary font-bold">Rp {camera.pricePerDay.toLocaleString('id-ID')} <span className="text-[10px] font-normal">/ hari</span></p>
          </div>
        </div>

        {/* Start Date & Duration */}
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
             <h3 className="text-sm font-bold uppercase text-secondary tracking-widest">Waktu & Durasi</h3>
             {days >= 3 && <span className="text-[10px] bg-emerald-500/20 text-emerald-500 px-2 py-0.5 rounded font-bold uppercase">Diskon Hemat</span>}
          </div>
          
          <div className="bg-surface rounded-2xl p-4 space-y-5 border border-white/5">
            {/* Start Date Input */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-xl">event</span>
                <span className="text-xs font-bold text-secondary uppercase tracking-wider">Pilih Tanggal Mulai</span>
              </div>
              <input 
                type="date" 
                min={minDate}
                value={startDateStr}
                onChange={(e) => setStartDateStr(e.target.value)}
                className="w-full h-12 bg-dark border border-white/10 rounded-xl px-4 text-sm font-bold text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all color-scheme-dark"
              />
            </div>

            {/* Duration Control */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <span className="text-sm font-bold">Durasi Sewa</span>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => setDays(Math.max(1, days - 1))} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold active:bg-white/10 transition-colors">-</button>
                <span className="font-bold w-6 text-center text-lg">{days}</span>
                <button onClick={() => setDays(days + 1)} className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-bold shadow-lg shadow-primary/30 active:scale-95 transition-all">+</button>
              </div>
            </div>

            {/* Rent Date Summary Preview */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between px-2 bg-white/5 rounded-xl p-3">
               <div className="flex flex-col">
                  <span className="text-[9px] text-secondary font-bold uppercase tracking-tighter">Mulai Sewa</span>
                  <span className="text-xs font-black text-white">{formatDate(startDate)}</span>
               </div>
               <div className="flex flex-col items-center opacity-50">
                  <span className="text-[8px] font-bold text-primary mb-1">{days} Hari</span>
                  <span className="material-symbols-outlined text-primary text-sm">trending_flat</span>
               </div>
               <div className="flex flex-col text-right">
                  <span className="text-[9px] text-secondary font-bold uppercase tracking-tighter">Berakhir</span>
                  <span className="text-xs font-black text-white">{formatDate(endDate)}</span>
               </div>
            </div>
          </div>
        </section>

        {/* Logistics */}
        <section>
          <h3 className="text-sm font-bold uppercase text-secondary tracking-widest mb-3 px-1">Metode Pengambilan</h3>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button 
              onClick={() => setMethod('Pickup')}
              className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all group ${method === 'Pickup' ? 'border-primary bg-primary/10' : 'border-white/5 bg-surface opacity-60'}`}
            >
              <span className={`material-symbols-outlined ${method === 'Pickup' ? 'text-primary' : 'text-secondary'}`}>storefront</span>
              <span className="text-xs font-bold">Ambil di Toko</span>
              <p className="text-[8px] text-secondary opacity-0 group-hover:opacity-100 transition-opacity">Gratis Biaya Antar</p>
            </button>
            <button 
              onClick={() => setMethod('COD')}
              className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all group ${method === 'COD' ? 'border-primary bg-primary/10' : 'border-white/5 bg-surface opacity-60'}`}
            >
              <span className={`material-symbols-outlined ${method === 'COD' ? 'text-primary' : 'text-secondary'}`}>local_shipping</span>
              <span className="text-xs font-bold">COD / Antar</span>
              <p className="text-[8px] text-secondary opacity-0 group-hover:opacity-100 transition-opacity">Lebih Praktis</p>
            </button>
          </div>

          {/* Store Address (Only for Pickup) */}
          {method === 'Pickup' && (
            <div className="animate-in slide-in-from-top duration-300">
              <div className="bg-surface rounded-2xl p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-primary text-xl">storefront</span>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">Lokasi Pengambilan Unit</span>
                </div>
                <p className="text-sm font-bold text-white mb-1">Toko LensRent Pro Tasikmalaya</p>
                <p className="text-xs text-secondary leading-relaxed">
                  Jalan Cilolohan Rt016 Rw02 Kota Tasikmalaya Provinsi Jawa Barat
                </p>
              </div>
            </div>
          )}

          {/* Address Input (Only for COD) */}
          {method === 'COD' && (
            <div className="animate-in slide-in-from-top duration-300">
              <div className="bg-surface rounded-2xl p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">Alamat Lengkap Pengiriman</span>
                </div>
                <textarea 
                  placeholder="Contoh: Jl. Sudirman No. 123, Apartemen City Light Tower A Lt. 5, Jakarta Selatan"
                  className="w-full h-24 bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none placeholder:text-secondary/50"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                <p className="text-[9px] text-secondary mt-2 leading-tight">Pastikan alamat jelas untuk mempercepat proses pengantaran oleh kurir kami.</p>
              </div>
            </div>
          )}
        </section>

        {/* Payment Method Selection */}
        <section>
          <h3 className="text-sm font-bold uppercase text-secondary tracking-widest mb-3 px-1">Metode Pembayaran</h3>
          <div className="bg-surface rounded-2xl p-2 border border-white/5 flex gap-2">
            <button 
              onClick={() => setPaymentMethod('Cash')}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${paymentMethod === 'Cash' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover:bg-white/5'}`}
            >
              <span className="material-symbols-outlined">payments</span>
              <span className="text-xs font-bold">Cash / Tunai</span>
            </button>
            <button 
              onClick={() => setPaymentMethod('E-Wallet')}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${paymentMethod === 'E-Wallet' ? 'bg-primary text-white shadow-lg' : 'text-secondary hover:bg-white/5'}`}
            >
              <span className="material-symbols-outlined">account_balance_wallet</span>
              <span className="text-xs font-bold">Transfer E-Wallet</span>
            </button>
          </div>

          {/* E-Wallet Details */}
          {paymentMethod === 'E-Wallet' && (
            <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              {/* Destination Info */}
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-sm">account_balance</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Rekening Tujuan (DANA)</span>
                </div>
                <div className="space-y-1 ml-11">
                  <p className="text-xl font-black tracking-widest text-white">0813 1144 5667</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-secondary font-medium">Atas Nama:</span>
                    <span className="text-[11px] text-white font-bold uppercase">MUHAMMAD AULIA</span>
                  </div>
                </div>
              </div>

              {/* Customer E-Wallet Selection */}
              <div className="p-4 bg-surface border border-white/5 rounded-2xl space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-secondary ml-1">Pilih E-Wallet Anda</h4>
                <div className="flex gap-2">
                  {['DANA', 'OVO', 'GOPAY'].map((wallet) => (
                    <button
                      key={wallet}
                      onClick={() => setCustomerEWallet(wallet as any)}
                      className={`flex-1 py-2 rounded-xl text-[10px] font-bold border transition-all ${
                        customerEWallet === wallet
                          ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105'
                          : 'bg-dark border-white/10 text-secondary'
                      }`}
                    >
                      {wallet}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-secondary uppercase ml-1">Nomor Pengirim</label>
                  <input
                    type="tel"
                    placeholder="Masukkan nomor HP akun E-Wallet Anda"
                    className="w-full h-12 bg-dark border border-white/10 rounded-xl px-4 text-xs font-bold text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    value={customerNumber}
                    onChange={(e) => setCustomerNumber(e.target.value)}
                  />
                  <p className="text-[8px] text-secondary italic ml-1">Nomor ini digunakan untuk verifikasi transfer oleh tim admin kami.</p>
                </div>
              </div>
            </div>
          )}

          <p className="px-4 mt-3 text-[10px] text-secondary italic leading-relaxed">
            {paymentMethod === 'Cash' 
              ? `Bayar tunai ${method === 'Pickup' ? 'langsung di toko saat pengambilan.' : 'saat kurir tiba di lokasi (COD).'}`
              : `Lakukan transfer dari ${customerEWallet} Anda ke rekening DANA toko di atas ${method === 'Pickup' ? 'saat pengambilan di toko.' : 'setelah kurir tiba di lokasi.'}`}
          </p>
        </section>

        {/* Price Summary */}
        <section className="bg-surface rounded-2xl p-5 border border-white/5 space-y-3 shadow-inner">
          <div className="flex justify-between text-xs">
            <span className="text-secondary">Biaya Sewa ({days} Hari)</span>
            <span className="font-medium">Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-secondary">Biaya Layanan</span>
            <span className="font-medium">Rp {serviceFee.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-secondary">Proteksi Peralatan</span>
            <span className="font-medium">Rp {protectionFee.toLocaleString('id-ID')}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-xs text-emerald-500 font-bold bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">local_offer</span> Diskon Durasi</span>
              <span>-Rp {discount.toLocaleString('id-ID')}</span>
            </div>
          )}
          <div className="pt-3 mt-3 border-t border-white/10 flex justify-between items-center">
            <span className="font-bold">Total Bayar</span>
            <span className="text-primary text-2xl font-black tracking-tight">Rp {total.toLocaleString('id-ID')}</span>
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-dark/95 border-t border-white/10 z-50 ios-blur">
        <button 
          onClick={handleConfirm}
          className="w-full h-16 bg-primary rounded-2xl font-black text-lg shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          Selesaikan Pesanan
          <span className="material-symbols-outlined">send</span>
        </button>
      </div>
    </div>
  );
};

export default CheckoutView;
