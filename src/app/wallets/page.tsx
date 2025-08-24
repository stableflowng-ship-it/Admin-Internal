'use client';

import { useState } from 'react';
import DashboardLayout from '../dashboard-layout';
import { WalletIcon, DocumentDuplicateIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const wallets = [
  {
    id: 1,
    merchant: 'TechMart Solutions',
    address: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
    chain: 'Base',
    balance: {
      usdc: '12,450.00',
      usdt: '8,920.50',
    },
    status: 'active',
    lastActivity: '2 minutes ago',
  },
  {
    id: 2,
    merchant: 'FoodExpress Ltd',
    address: 'TRx1234567890abcdef1234567890abcdef123456',
    chain: 'Tron',
    balance: {
      usdc: '0.00',
      usdt: '15,670.25',
    },
    status: 'active',
    lastActivity: '5 minutes ago',
  },
  {
    id: 3,
    merchant: 'FashionHub',
    address: '0x9876543210fedcba9876543210fedcba98765432',
    chain: 'BEP20',
    balance: {
      usdc: '3,240.75',
      usdt: '0.00',
    },
    status: 'inactive',
    lastActivity: '1 hour ago',
  },
];

const chainColors = {
  Base: 'bg-blue-100 text-blue-800',
  Tron: 'bg-red-100 text-red-800',
  BEP20: 'bg-green-100 text-green-800',
};

const statusColors = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
};

export default function WalletsPage() {
  const [showBalances, setShowBalances] = useState(true);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Page Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Wallets</h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Manage merchant wallet addresses and monitor balances
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowBalances(!showBalances)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                  {showBalances ? (
                    <EyeSlashIcon className="h-4 w-4 mr-2" />
                  ) : (
                    <EyeIcon className="h-4 w-4 mr-2" />
                  )}
                  {showBalances ? 'Hide' : 'Show'} Balances
                </button>
              </div>
            </div>
          </div>

          {/* Wallet Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {wallets.map((wallet) => (
              <div key={wallet.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <WalletIcon className="h-5 w-5 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900">{wallet.merchant}</h3>
                  </div>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[wallet.status as keyof typeof statusColors]}`}>
                    {wallet.status}
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Chain */}
                  <div>
                    <p className="text-sm text-gray-500">Chain</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${chainColors[wallet.chain as keyof typeof chainColors]}`}>
                      {wallet.chain}
                    </span>
                  </div>

                  {/* Address */}
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Wallet Address</p>
                    <div className="flex items-center space-x-2">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded flex-1 truncate">
                        {wallet.address}
                      </code>
                      <button
                        onClick={() => copyToClipboard(wallet.address)}
                        className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                      >
                        <DocumentDuplicateIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Balances */}
                  {showBalances && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Balances</p>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">USDC</span>
                          <span className="text-sm font-semibold text-gray-900">{wallet.balance.usdc}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">USDT</span>
                          <span className="text-sm font-semibold text-gray-900">{wallet.balance.usdt}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Last Activity */}
                  <div>
                    <p className="text-sm text-gray-500">Last Activity</p>
                    <p className="text-sm text-gray-900">{wallet.lastActivity}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
