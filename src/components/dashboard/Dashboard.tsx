'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import OverviewCards from '@/components/dashboard/OverviewCards';
import TransactionChart from '@/components/charts/TransactionChart';
import MerchantTable from '@/components/dashboard/MerchantTable';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import ChainMetrics from '@/components/dashboard/ChainMetrics';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Monitor StableFlow payment gateway operations and metrics
              </p>
            </div>

            {/* Overview Cards */}
            <OverviewCards />

            {/* Charts and Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <TransactionChart />
              <ChainMetrics />
            </div>

            {/* Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MerchantTable />
              <RecentTransactions />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
