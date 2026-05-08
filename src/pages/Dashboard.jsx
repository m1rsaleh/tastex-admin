import { useEffect, useState } from 'react';
import { UtensilsCrossed, FolderTree, QrCode, TrendingUp } from 'lucide-react';
import useAuthStore from '../store/authStore';
import api from '../api/client';

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const [stats, setStats] = useState({
    menuItems: 0,
    categories: 0,
    qrScans: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [menuRes, catRes] = await Promise.all([
        api.get('/menu'),
        api.get('/categories')
      ]);

      setStats({
        menuItems: menuRes.data?.length || 0,
        categories: catRes.data?.length || 0,
        qrScans: 0
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const trialDaysLeft = user?.trialEndsAt 
    ? Math.ceil((new Date(user.trialEndsAt) - new Date()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-light mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back, {user?.name}</p>
      </div>

      {user?.plan === 'trial' && trialDaysLeft > 0 && (
        <div className="bg-primary/10 border border-primary/50 text-primary px-6 py-4 rounded-lg mb-8">
          <p className="font-semibold">Trial: {trialDaysLeft} days remaining</p>
          <p className="text-sm mt-1">Upgrade to PRO to unlock all features</p>
        </div>
      )}

      {user?.plan === 'trial' && trialDaysLeft <= 0 && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-6 py-4 rounded-lg mb-8">
          <p className="font-semibold">Trial expired</p>
          <p className="text-sm mt-1">Please upgrade your plan to continue using TASTEX</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <UtensilsCrossed className="text-primary" size={24} />
            </div>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-gray-400 text-sm">Menu Items</p>
          <p className="text-3xl font-semibold mt-1">
            {loading ? '...' : stats.menuItems}
          </p>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <FolderTree className="text-primary" size={24} />
            </div>
          </div>
          <p className="text-gray-400 text-sm">Categories</p>
          <p className="text-3xl font-semibold mt-1">
            {loading ? '...' : stats.categories}
          </p>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <QrCode className="text-primary" size={24} />
            </div>
          </div>
          <p className="text-gray-400 text-sm">QR Scans</p>
          <p className="text-3xl font-semibold mt-1">
            {loading ? '...' : stats.qrScans}
          </p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6">
        <h2 className="text-xl font-light mb-4">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="/menu"
            className="flex items-center gap-3 p-4 bg-dark border border-border rounded-lg hover:border-primary transition"
          >
            <UtensilsCrossed size={20} className="text-primary" />
            <div>
              <p className="font-semibold">Manage Menu</p>
              <p className="text-sm text-gray-400">Add or edit menu items</p>
            </div>
          </a>

          <a
            href="/qr-codes"
            className="flex items-center gap-3 p-4 bg-dark border border-border rounded-lg hover:border-primary transition"
          >
            <QrCode size={20} className="text-primary" />
            <div>
              <p className="font-semibold">Generate QR Codes</p>
              <p className="text-sm text-gray-400">Create QR codes for tables</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
