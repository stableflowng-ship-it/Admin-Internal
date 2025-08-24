'use client';

import { useState } from 'react';
import DashboardLayout from '../dashboard-layout';
import { 
  ExclamationTriangleIcon, 
  XCircleIcon, 
  CheckCircleIcon, 
  InformationCircleIcon,
  BellIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';

const alerts = [
  {
    id: 1,
    type: 'error',
    title: 'PayCrest API Downtime',
    message: 'PayCrest settlement service is experiencing downtime. Payouts may be delayed.',
    timestamp: '2 minutes ago',
    status: 'active',
    priority: 'high',
    affected: 'All merchants',
  },
  {
    id: 2,
    type: 'warning',
    title: 'High Transaction Volume',
    message: 'Transaction volume is 25% higher than usual. Monitor system performance.',
    timestamp: '15 minutes ago',
    status: 'active',
    priority: 'medium',
    affected: 'System-wide',
  },
  {
    id: 3,
    type: 'info',
    title: 'New Merchant Registration',
    message: 'TechMart Solutions has completed KYC verification and is now active.',
    timestamp: '1 hour ago',
    status: 'resolved',
    priority: 'low',
    affected: 'TechMart Solutions',
  },
  {
    id: 4,
    type: 'success',
    title: 'System Maintenance Complete',
    message: 'Scheduled maintenance has been completed successfully.',
    timestamp: '2 hours ago',
    status: 'resolved',
    priority: 'low',
    affected: 'System-wide',
  },
  {
    id: 5,
    type: 'error',
    title: 'Failed Payout',
    message: 'Payout PAY-003 failed due to insufficient funds in merchant account.',
    timestamp: '3 hours ago',
    status: 'active',
    priority: 'high',
    affected: 'FashionHub',
  },
];

const alertConfig = {
  error: {
    icon: XCircleIcon,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-200',
  },
  warning: {
    icon: ExclamationTriangleIcon,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    borderColor: 'border-yellow-200',
  },
  info: {
    icon: InformationCircleIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-200',
  },
  success: {
    icon: CheckCircleIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-200',
  },
};

const priorityColors = {
  high: 'bg-red-100 text-red-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-gray-100 text-gray-800',
};

export default function AlertsPage() {
  const [filter, setFilter] = useState('all');
  const [showResolved, setShowResolved] = useState(true);

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'active') return alert.status === 'active';
    if (filter === 'resolved') return alert.status === 'resolved';
    return alert.type === filter;
  });

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Page Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Alerts & Notifications</h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Monitor system alerts and manage notifications
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowResolved(!showResolved)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                  {showResolved ? (
                    <EyeSlashIcon className="h-4 w-4 mr-2" />
                  ) : (
                    <EyeIcon className="h-4 w-4 mr-2" />
                  )}
                  {showResolved ? 'Hide' : 'Show'} Resolved
                </button>
              </div>
            </div>
          </div>

          {/* Alert Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <XCircleIcon className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-500">Active Errors</h3>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-500">Warnings</h3>
                  <p className="text-2xl font-bold text-gray-900">1</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <InformationCircleIcon className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-500">Info</h3>
                  <p className="text-2xl font-bold text-gray-900">1</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <CheckCircleIcon className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-500">Resolved</h3>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  filter === 'all'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Alerts
              </button>
              <button
                onClick={() => setFilter('error')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  filter === 'error'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Errors
              </button>
              <button
                onClick={() => setFilter('warning')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  filter === 'warning'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Warnings
              </button>
              <button
                onClick={() => setFilter('info')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  filter === 'info'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Info
              </button>
              <button
                onClick={() => setFilter('success')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  filter === 'success'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Success
              </button>
            </div>
          </div>

          {/* Alerts List */}
          <div className="space-y-4">
            {filteredAlerts.map((alert) => {
              const config = alertConfig[alert.type as keyof typeof alertConfig];
              const AlertIcon = config.icon;
              
              return (
                <div
                  key={alert.id}
                  className={`bg-white rounded-xl shadow-sm border-l-4 ${config.borderColor} p-6 hover:shadow-md transition-shadow duration-200`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <AlertIcon className={`h-6 w-6 ${config.color} mt-1`} />
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${priorityColors[alert.priority as keyof typeof priorityColors]}`}>
                            {alert.priority}
                          </span>
                          {alert.status === 'active' && (
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 mb-2">{alert.message}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>Affected: {alert.affected}</span>
                          <span>•</span>
                          <span>{alert.timestamp}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {alert.status === 'active' && (
                        <button className="text-blue-600 hover:text-blue-900 text-sm font-medium transition-colors duration-200">
                          Resolve
                        </button>
                      )}
                      <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
                        <BellIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
