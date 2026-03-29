'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { LayoutGrid, Package, Heart, Zap, LogOut } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const tabs = [
    { name: 'Overview', href: '/dashboard', icon: LayoutGrid },
    { name: 'My Listings', href: '/dashboard/listings', icon: Package },
    { name: 'Saved Items', href: '/dashboard/saved', icon: Heart },
    { name: 'Orders', href: '/dashboard/orders', icon: Zap },
  ];

  return (
    <main className="min-h-screen bg-translucent">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground">Dashboard</h1>
            <p className="text-foreground font-semibold mt-2">Manage your Thriftit account</p>
          </div>
          <button className="px-4 py-2 text-foreground hover:text-foreground flex items-center gap-2 transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border/50 mb-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.name}
              </Link>
            );
          })}
        </div>

        {/* Content */}
        <div className="animate-in fade-in duration-300">
          {children}
        </div>
      </div>
    </main>
  );
}
