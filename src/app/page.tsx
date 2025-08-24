import DashboardLayout from './dashboard-layout';
import OverviewCards from '@/components/dashboard/OverviewCards';
import TransactionChart from '@/components/charts/TransactionChart';
import MerchantTable from '@/components/dashboard/MerchantTable';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import ChainMetrics from '@/components/dashboard/ChainMetrics';

export default function Home() {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Page Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Monitor StableFlow payment gateway operations and metrics
                </p>
              </div>
              <div className="hidden lg:flex items-center space-x-2 text-sm text-gray-500">
                <span>Last updated:</span>
                <span className="font-medium">{new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>

          {/* Overview Cards */}
          <OverviewCards />

          {/* Charts and Analytics */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
            <TransactionChart />
            <ChainMetrics />
          </div>

          {/* Tables */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
            <MerchantTable />
            <RecentTransactions />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
