import Link from 'next/link';
import { 
  Home, 
  FileText, 
  DollarSign, 
  Info, 
  Phone, 
  Settings,
  ExternalLink,
  Edit
} from 'lucide-react';

export default function AdminDashboard() {
  const quickActions = [
    {
      title: 'Edit Homepage',
      description: 'Update hero section, features, and benefits',
      href: '/admin/homepage',
      icon: Settings,
      color: 'bg-blue-500',
    },
    {
      title: 'Manage Features',
      description: 'Edit feature descriptions and benefits',
      href: '/admin/features',
      icon: FileText,
      color: 'bg-green-500',
    },
    {
      title: 'Update Pricing',
      description: 'Modify pricing tiers and features',
      href: '/admin/pricing',
      icon: DollarSign,
      color: 'bg-purple-500',
    },
    {
      title: 'Edit About Page',
      description: 'Update company information and values',
      href: '/admin/about',
      icon: Info,
      color: 'bg-orange-500',
    },
  ];

  const stats = [
    { label: 'Total Pages', value: '5', change: '+0' },
    { label: 'Last Updated', value: 'Today', change: 'Homepage' },
    { label: 'Site Status', value: 'Live', change: 'Active' },
    { label: 'Admin Sessions', value: '1', change: 'Current' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">
              Manage your Plant Planner website content and settings
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            View Website
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-500">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              href={action.href}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-200 group"
            >
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
              <p className="text-sm text-gray-600">{action.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {[
              {
                action: 'Website launched',
                time: 'Just now',
                description: 'Plant Planner website is now live and ready for visitors',
                icon: Home,
              },
              {
                action: 'Admin account created',
                time: '2 minutes ago',
                description: 'Administrator access has been configured',
                icon: Settings,
              },
              {
                action: 'Content management system ready',
                time: '5 minutes ago',
                description: 'All pages and content are ready for editing',
                icon: Edit,
              },
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <activity.icon className="w-4 h-4 text-primary-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}