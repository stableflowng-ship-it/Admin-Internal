'use client';

import { useState } from 'react';
import DashboardLayout from '../dashboard-layout';
import { 
  CogIcon, 
  ShieldCheckIcon, 
  CreditCardIcon, 
  BellIcon,
  UserIcon,
  KeyIcon
} from '@heroicons/react/24/outline';

const settingsSections = [
  {
    id: 'general',
    name: 'General Settings',
    icon: CogIcon,
    description: 'Basic system configuration and preferences',
  },
  {
    id: 'security',
    name: 'Security & Access',
    icon: ShieldCheckIcon,
    description: 'Authentication, permissions, and security settings',
  },
  {
    id: 'payments',
    name: 'Payment Settings',
    icon: CreditCardIcon,
    description: 'Payment gateway configuration and fees',
  },
  {
    id: 'notifications',
    name: 'Notifications',
    icon: BellIcon,
    description: 'Alert and notification preferences',
  },
  {
    id: 'users',
    name: 'User Management',
    icon: UserIcon,
    description: 'Admin users and role management',
  },
  {
    id: 'api',
    name: 'API Configuration',
    icon: KeyIcon,
    description: 'API keys and integration settings',
  },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('general');

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Page Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-2 text-lg">
              Configure system settings and preferences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <nav className="space-y-1">
                  {settingsSections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                          activeSection === section.id
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <Icon className="h-5 w-5 mr-3" />
                        {section.name}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {settingsSections.find(s => s.id === activeSection)?.name}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {settingsSections.find(s => s.id === activeSection)?.description}
                  </p>
                </div>
                <div className="p-6">
                  {activeSection === 'general' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-md font-medium text-gray-900 mb-4">System Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Company Name</label>
                            <input
                              type="text"
                              defaultValue="StableFlow"
                              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">System Timezone</label>
                            <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                              <option>UTC</option>
                              <option>WAT (West Africa Time)</option>
                              <option>EST (Eastern Standard Time)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSection === 'security' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-md font-medium text-gray-900 mb-4">Authentication</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">Two-Factor Authentication</p>
                              <p className="text-sm text-gray-500">Require 2FA for all admin users</p>
                            </div>
                            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">Session Timeout</p>
                              <p className="text-sm text-gray-500">Auto-logout after inactivity</p>
                            </div>
                            <select className="border border-gray-300 rounded-md px-3 py-1 text-sm">
                              <option>30 minutes</option>
                              <option>1 hour</option>
                              <option>4 hours</option>
                              <option>Never</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSection === 'payments' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-md font-medium text-gray-900 mb-4">Payment Configuration</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Transaction Fee (%)</label>
                            <input
                              type="number"
                              defaultValue="2.5"
                              step="0.1"
                              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Minimum Transaction</label>
                            <input
                              type="number"
                              defaultValue="100"
                              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSection === 'notifications' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-md font-medium text-gray-900 mb-4">Email Notifications</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">System Alerts</p>
                              <p className="text-sm text-gray-500">Critical system notifications</p>
                            </div>
                            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">Transaction Reports</p>
                              <p className="text-sm text-gray-500">Daily transaction summaries</p>
                            </div>
                            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">New Merchant Registrations</p>
                              <p className="text-sm text-gray-500">Notifications when new merchants join</p>
                            </div>
                            <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSection === 'users' && (
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h3 className="text-md font-medium text-gray-900">Admin Users</h3>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200">
                          Add User
                        </button>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Admin User</p>
                            <p className="text-sm text-gray-500">admin@stableflow.com</p>
                          </div>
                          <span className="text-sm text-gray-500">Super Admin</span>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Support Team</p>
                            <p className="text-sm text-gray-500">support@stableflow.com</p>
                          </div>
                          <span className="text-sm text-gray-500">Support</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSection === 'api' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-md font-medium text-gray-900 mb-4">API Keys</h3>
                        <div className="space-y-4">
                          <div className="p-4 border border-gray-200 rounded-md">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-gray-900">Production API Key</p>
                                <p className="text-sm text-gray-500">sk_live_...</p>
                              </div>
                              <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                                Regenerate
                              </button>
                            </div>
                          </div>
                          <div className="p-4 border border-gray-200 rounded-md">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-gray-900">Test API Key</p>
                                <p className="text-sm text-gray-500">sk_test_...</p>
                              </div>
                              <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                                Regenerate
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <div className="flex justify-end space-x-3">
                      <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200">
                        Cancel
                      </button>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200">
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
