
import React from 'react';
import { AdminUser } from '../../types';

interface AdminManagementProps {
  admins: AdminUser[];
  onBack: () => void;
  onUpdate: (admins: AdminUser[]) => void;
}

const AdminManagement: React.FC<AdminManagementProps> = ({ admins, onBack, onUpdate }) => {
  const removeAdmin = (id: string) => {
    if (confirm('Hapus akses admin ini?')) {
      onUpdate(admins.filter(a => a.id !== id));
    }
  };

  const addAdmin = () => {
    const name = prompt('Nama Admin Baru:');
    if (name) {
      const newAdmin: AdminUser = {
        id: `ADM-${Date.now()}`,
        name,
        email: `${name.toLowerCase().replace(' ', '')}@lensrent.pro`,
        lastLogin: 'Belum pernah'
      };
      onUpdate([...admins, newAdmin]);
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-primary"><span className="material-symbols-outlined">arrow_back_ios</span></button>
          <h1 className="text-lg font-bold">Kelola Akun Admin</h1>
        </div>
        <button onClick={addAdmin} className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined">person_add</span>
        </button>
      </header>

      <main className="p-4 space-y-3">
        {admins.map(admin => (
          <div key={admin.id} className="bg-surface rounded-2xl p-4 border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">person</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">{admin.name}</h4>
                <p className="text-[10px] text-secondary">{admin.email}</p>
                <p className="text-[9px] text-emerald-500 font-bold mt-1 uppercase">Aktif • {admin.lastLogin}</p>
              </div>
            </div>
            <button onClick={() => removeAdmin(admin.id)} className="text-rose-500 p-2 rounded-full hover:bg-rose-500/10">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
        ))}

        <div className="p-6 text-center mt-10">
           <p className="text-xs text-secondary italic">Hanya owner yang dapat menambah atau menghapus kredensial akses dashboard admin operasional.</p>
        </div>
      </main>
    </div>
  );
};

export default AdminManagement;
