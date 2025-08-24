'use client';

import { 
  UsersIcon, 
  CreditCardIcon, 
  BanknotesIcon, 
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';

const stats = [
  {
    name: 'Total Merchants',
    value: '1,247',
    change: '+12.5%',
    changeType: 'positive',
    icon: UsersIcon,
    description: 'Active merchants this month',
  },
  {
    name: 'Transaction Volume',
    value: '₦2.4B',
    change: '+8.2%',
    changeType: 'positive',
    icon: CreditCardIcon,
    description: 'Total volume processed',
  },
  {
    name: 'Daily Transactions',
    value: '3,847',
    change: '+15.3%',
    changeType: 'positive',
    icon: ChartBarIcon,
    description: 'Transactions today',
  },
  {
    name: 'Pending Payouts',
    value: '₦127M',
    change: '-2.1%',
    changeType: 'negative',
    icon: BanknotesIcon,
    description: 'Awaiting settlement',
  },
];

export default function OverviewCards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.name}
          className="relative overflow-hidden rounded-xl bg-white px-6 py-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
        >
          <dt>
            <div className="absolute rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-3 shadow-lg">
              <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <p className="ml-16 truncate text-sm font-medium text-gray-500">
              {item.name}
            </p>
          </dt>
          <dd className="ml-16 flex items-baseline">
            <p className="text-2xl font-bold text-gray-900">{item.value}</p>
            <p
              className={`ml-2 flex items-baseline text-sm font-semibold ${
                item.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {item.changeType === 'positive' ? (
                <ArrowTrendingUpIcon className="h-4 w-4 flex-shrink-0 self-center" aria-hidden="true" />
              ) : (
                <ArrowTrendingDownIcon className="h-4 w-4 flex-shrink-0 self-center" aria-hidden="true" />
              )}
              <span className="sr-only">
                {item.changeType === 'positive' ? 'Increased' : 'Decreased'} by
              </span>
              {item.change}
            </p>
          </dd>
          <dd className="ml-16 mt-2">
            <p className="text-sm text-gray-500">{item.description}</p>
          </dd>
        </div>
      ))}
    </div>
  );
}
