
import React, { useState } from 'react';
import { UserRole, Camera, Order, Transaction, StockLog, AdminUser, User, PaymentMethod } from './types';
import { INITIAL_CAMERAS, MOCK_ORDERS, MOCK_TRANSACTIONS } from './constants';
import LoginView from './views/Auth/LoginView';
import CustomerHome from './views/Customer/Home';
import CameraDetail from './views/Customer/CameraDetail';
import CheckoutView from './views/Customer/CheckoutView';
import AdminDashboard from './views/Admin/Dashboard';
import CatalogManagement from './views/Admin/CatalogManagement';
import OwnerDashboard from './views/Owner/Dashboard';
import FinancialReport from './views/Owner/FinancialReport';
import StockAudit from './views/Owner/StockAudit';
import AdminManagement from './views/Owner/AdminManagement';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null);
  const [cameras, setCameras] = useState<Camera[]>(INITIAL_CAMERAS);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [stockLogs, setStockLogs] = useState<StockLog[]>([]);
  const [admins, setAdmins] = useState<AdminUser[]>([
    { id: 'ADM-1', name: 'Andi Operasional', email: 'andi@lensrent.pro', lastLogin: '10 Menit lalu' },
    { id: 'ADM-2', name: 'Siti Logistik', email: 'siti@lensrent.pro', lastLogin: '2 Jam lalu' }
  ]);

  const handleLogin = (user: User) => {
    // Memberikan nilai default untuk user baru jika belum ada
    const defaultPayments: PaymentMethod[] = [
      { id: 'pm-1', type: 'Cash', isDefault: true },
      { id: 'pm-2', type: 'E-Wallet', provider: 'GoPay', accountNumber: user.phoneNumber || '0812-3456-7890', isDefault: false }
    ];

    const fullUser: User = {
      ...user,
      phoneNumber: user.phoneNumber || '0812-3456-7890',
      addresses: user.addresses || ['Jl. Fotografi No. 1, Jakarta Selatan'],
      paymentMethods: user.paymentMethods || defaultPayments
    };
    setCurrentUser(fullUser);
    setCurrentView('home');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  const addStockLog = (log: Omit<StockLog, 'id' | 'timestamp'>) => {
    const newLog: StockLog = {
      ...log,
      id: `LOG-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now()
    };
    setStockLogs([newLog, ...stockLogs]);
  };

  const renderView = () => {
    if (!currentUser) return <LoginView onLogin={handleLogin} />;

    switch (currentUser.role) {
      case UserRole.CUSTOMER:
        if (currentView === 'detail' && selectedCamera) return <CameraDetail camera={selectedCamera} onBack={() => setCurrentView('home')} onRent={() => setCurrentView('checkout')} />;
        if (currentView === 'checkout' && selectedCamera) return <CheckoutView camera={selectedCamera} onConfirm={(order) => { setOrders([order, ...orders]); setCurrentView('home'); }} onBack={() => setCurrentView('detail')} />;
        return (
          <CustomerHome 
            currentUser={currentUser} 
            cameras={cameras} 
            orders={orders} 
            onSelect={(cam) => { setSelectedCamera(cam); setCurrentView('detail'); }} 
            onLogout={logout}
            onUpdateUser={handleUpdateUser}
          />
        );

      case UserRole.ADMIN:
        if (currentView === 'catalog') return <CatalogManagement cameras={cameras} onBack={() => setCurrentView('dashboard')} onUpdate={(newCams) => setCameras(newCams)} onLog={addStockLog} />;
        return <AdminDashboard orders={orders} onUpdateOrders={setOrders} onManageCatalog={() => setCurrentView('catalog')} onLogout={logout} onLog={addStockLog} cameras={cameras} />;

      case UserRole.OWNER:
        if (currentView === 'financial') return <FinancialReport transactions={transactions} onBack={() => setCurrentView('dashboard')} />;
        if (currentView === 'audit') return <StockAudit logs={stockLogs} onBack={() => setCurrentView('dashboard')} />;
        if (currentView === 'admins') return <AdminManagement admins={admins} onBack={() => setCurrentView('dashboard')} onUpdate={setAdmins} />;
        return <OwnerDashboard transactions={transactions} onSeeReport={() => setCurrentView('financial')} onSeeAudit={() => setCurrentView('audit')} onManageAdmins={() => setCurrentView('admins')} onLogout={logout} />;

      default:
        return <LoginView onLogin={handleLogin} />;
    }
  };

  return <div className="min-h-screen">{renderView()}</div>;
};

export default App;
