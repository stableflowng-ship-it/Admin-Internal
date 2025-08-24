# StableFlow Admin Dashboard

A comprehensive admin dashboard for managing the StableFlow payment gateway operations. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### Dashboard Overview
- **Real-time Metrics**: Monitor transaction volume, merchant count, success rates, and pending payouts
- **Interactive Charts**: Visualize transaction trends, chain distribution, and daily activity
- **Quick Actions**: Access key functions and view recent activity

### Merchant Management
- **Merchant Directory**: View all registered merchants with detailed information
- **KYC Status Tracking**: Monitor verification status and compliance
- **Performance Analytics**: Track merchant transaction volumes and success rates
- **Account Management**: Enable/disable accounts and manage permissions

### Transaction Monitoring
- **Real-time Tracking**: Monitor all payment transactions across supported chains
- **Status Management**: Track completed, pending, and failed transactions
- **Chain Analytics**: View transaction distribution across Base, Tron, and BEP20 networks
- **Export Capabilities**: Download transaction reports and analytics

### Wallet Management
- **Wallet Overview**: Monitor merchant wallet addresses and balances
- **Balance Tracking**: Real-time USDC/USDT balance monitoring
- **Security Features**: Secure wallet address management with copy functionality
- **Activity Logs**: Track wallet activity and transaction history

### Payout System
- **Payout Monitoring**: Track all merchant payouts and settlement status
- **Bank Integration**: Monitor PayCrest integration and bank transfer status
- **Processing Analytics**: View processing times and success rates
- **Error Handling**: Identify and resolve failed payouts

### Analytics & Reporting
- **Comprehensive Analytics**: Detailed insights into system performance
- **Custom Time Ranges**: Filter data by day, week, month, or year
- **Performance Metrics**: Track key performance indicators and trends
- **Export Functionality**: Generate reports for business intelligence

### Alert System
- **Real-time Alerts**: Monitor system health and critical issues
- **Notification Management**: Configure alert preferences and delivery methods
- **Issue Tracking**: Track and resolve system alerts and warnings
- **Priority Management**: Categorize alerts by severity and priority

### System Settings
- **Configuration Management**: Centralized system configuration
- **Security Settings**: Manage authentication and access controls
- **Payment Configuration**: Configure PayCrest integration and fee structures
- **User Management**: Admin user roles and permissions

## Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **UI Components**: Headless UI
- **TypeScript**: Full type safety
- **Responsive Design**: Mobile-first approach

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd stableflow-admin
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── analytics/         # Analytics page
│   ├── alerts/           # Alerts and notifications
│   ├── merchants/        # Merchant management
│   ├── payouts/          # Payout monitoring
│   ├── settings/         # System settings
│   ├── transactions/     # Transaction monitoring
│   ├── wallets/          # Wallet management
│   ├── dashboard-layout.tsx  # Shared dashboard layout
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Dashboard home
├── components/           # Reusable components
│   ├── charts/          # Chart components
│   ├── dashboard/       # Dashboard-specific components
│   ├── layout/          # Layout components
│   └── ui/              # UI components
└── lib/                 # Utility functions
    └── utils.ts         # Common utilities
```

## Key Metrics Tracked

### Business Metrics
- Total transaction volume (NGN)
- Number of active merchants
- Daily transaction count
- Success rate percentage
- Average transaction value

### Technical Metrics
- PayCrest API uptime
- Processing time averages
- Failed transaction rates
- Chain-specific performance
- System response times

### Financial Metrics
- Pending payout amounts
- Settlement success rates
- Fee collection totals
- Revenue analytics
- Cash flow monitoring

## Security Features

- **Role-based Access Control**: Different permission levels for admin users
- **Secure Authentication**: Protected routes and session management
- **Data Encryption**: Sensitive data protection
- **Audit Logging**: Complete activity tracking
- **API Security**: Secure API key management

## Responsive Design

The dashboard is fully responsive and optimized for:
- Desktop computers (1920x1080 and above)
- Tablets (768px and above)
- Mobile devices (320px and above)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is proprietary software for StableFlow payment gateway operations.

## Support

For technical support or questions, please contact the development team.
