'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Base Network', value: 45, color: '#3B82F6' },
  { name: 'Tron', value: 30, color: '#EF4444' },
  { name: 'BEP20', value: 25, color: '#10B981' },
];

const chainStats = [
  { name: 'Base Network', volume: '₦1.2B', transactions: '1,847', successRate: '98.5%' },
  { name: 'Tron', volume: '₦720M', transactions: '1,234', successRate: '97.2%' },
  { name: 'BEP20', volume: '₦480M', transactions: '766', successRate: '96.8%' },
];

export default function ChainMetrics() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Chain Distribution</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Chain Stats */}
        <div className="space-y-4">
          {chainStats.map((chain) => (
            <div key={chain.name} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{chain.name}</h4>
                <span className="text-sm text-green-600 font-medium">
                  {chain.successRate}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Volume</p>
                  <p className="font-semibold text-gray-900">{chain.volume}</p>
                </div>
                <div>
                  <p className="text-gray-500">Transactions</p>
                  <p className="font-semibold text-gray-900">{chain.transactions}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
