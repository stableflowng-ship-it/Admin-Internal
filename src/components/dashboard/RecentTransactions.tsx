'use client';

import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

const transactions = [
  {
    id: 'TXN-001',
    merchant: 'TechMart Solutions',
    amount: '₦125,000',
    stablecoin: '1,250 USDC',
    status: 'completed',
    timestamp: '2 minutes ago',
    chain: 'Base',
  },
  {
    id: 'TXN-002',
    merchant: 'FoodExpress Ltd',
    amount: '₦89,500',
    stablecoin: '895 USDT',
    status: 'pending',
    timestamp: '5 minutes ago',
    chain: 'Tron',
  },
  {
    id: 'TXN-003',
    merchant: 'FashionHub',
    amount: '₦67,800',
    stablecoin: '678 USDC',
    status: 'failed',
    timestamp: '8 minutes ago',
    chain: 'BEP20',
  },
  {
    id: 'TXN-004',
    merchant: 'HealthCare Plus',
    amount: '₦234,000',
    stablecoin: '2,340 USDT',
    status: 'completed',
    timestamp: '12 minutes ago',
    chain: 'Base',
  },
  {
    id: 'TXN-005',
    merchant: 'AutoParts Pro',
    amount: '₦156,750',
    stablecoin: '1,567.5 USDC',
    status: 'completed',
    timestamp: '15 minutes ago',
    chain: 'Tron',
  },
];

const statusConfig = {
  completed: {
    icon: CheckCircleIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  pending: {
    icon: ClockIcon,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
  failed: {
    icon: XCircleIcon,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
};

const chainColors = {
  Base: 'bg-blue-100 text-blue-800',
  Tron: 'bg-red-100 text-red-800',
  BEP20: 'bg-green-100 text-green-800',
};

export default function RecentTransactions() {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
      </div>
      
      <div className="divide-y divide-gray-200">
        {transactions.map((transaction) => {
          const status = statusConfig[transaction.status as keyof typeof statusConfig];
          const StatusIcon = status.icon;
          
          return (
            <div key={transaction.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className={`p-1 rounded-full ${status.bgColor}`}>
                      <StatusIcon className={`h-4 w-4 ${status.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {transaction.merchant}
                      </p>
                      <p className="text-xs text-gray-500">
                        {transaction.id} • {transaction.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {transaction.amount}
                  </p>
                  <p className="text-xs text-gray-500">
                    {transaction.stablecoin}
                  </p>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${chainColors[transaction.chain as keyof typeof chainColors]}`}>
                    {transaction.chain}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="px-6 py-3 border-t border-gray-200">
        <button className="text-sm text-blue-600 hover:text-blue-900 font-medium">
          View all transactions →
        </button>
      </div>
    </div>
  );
}
