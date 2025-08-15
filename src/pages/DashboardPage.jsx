import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Target, 
  FileText, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity,
  ArrowUpRight,
  Calendar,
  Mail,
  MessageSquare
} from 'lucide-react'

const DashboardPage = () => {
  const stats = [
    {
      name: 'Active Campaigns',
      value: '12',
      change: '+2 this month',
      changeType: 'positive',
      icon: Target
    },
    {
      name: 'Content Assets',
      value: '34',
      change: '+8 this week',
      changeType: 'positive',
      icon: FileText
    },
    {
      name: 'Response Rate',
      value: '24.5%',
      change: '+3.2% vs biotech avg',
      changeType: 'positive',
      icon: TrendingUp
    },
    {
      name: 'ROI This Quarter',
      value: '$45.2K',
      change: '+12% vs last quarter',
      changeType: 'positive',
      icon: DollarSign
    }
  ]

  const recentCampaigns = [
    {
      id: '1',
      name: 'Q4 Outbound - Biotech VCs',
      type: 'outbound',
      status: 'active',
      responses: 18,
      sent: 120,
      lastActivity: '2 hours ago'
    },
    {
      id: '2',
      name: 'Thought Leadership - CRISPR',
      type: 'content',
      status: 'draft',
      responses: 0,
      sent: 0,
      lastActivity: '1 day ago'
    },
    {
      id: '3',
      name: 'Partnership Outreach - Pharma',
      type: 'outbound',
      status: 'completed',
      responses: 34,
      sent: 200,
      lastActivity: '3 days ago'
    }
  ]

  const upcomingTasks = [
    {
      id: '1',
      title: 'Review whitepaper draft',
      type: 'content',
      dueDate: 'Today',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Approve outreach templates',
      type: 'campaign',
      dueDate: 'Tomorrow',
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Monthly ROI review meeting',
      type: 'analytics',
      dueDate: 'Friday',
      priority: 'medium'
    }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back! Here's what's happening with your biotech marketing.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{stat.name}</p>
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="text-sm text-accent mt-1">{stat.change}</p>
                </div>
                <div className="bg-primary bg-opacity-20 p-3 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Campaigns */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Recent Campaigns</h3>
            <Link to="/campaigns" className="text-primary hover:text-blue-400 text-sm flex items-center">
              View all <ArrowUpRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentCampaigns.map((campaign) => (
              <div key={campaign.id} className="border border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white">{campaign.name}</h4>
                  <span className={`px-2 py-1 rounded-md text-xs ${
                    campaign.status === 'active' 
                      ? 'bg-accent bg-opacity-20 text-accent'
                      : campaign.status === 'draft'
                      ? 'bg-yellow-500 bg-opacity-20 text-yellow-400'
                      : 'bg-gray-500 bg-opacity-20 text-gray-400'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <div className="flex items-center">
                    {campaign.type === 'outbound' ? (
                      <Mail className="h-4 w-4 mr-1" />
                    ) : (
                      <FileText className="h-4 w-4 mr-1" />
                    )}
                    {campaign.type}
                  </div>
                  
                  {campaign.responses > 0 && (
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      {campaign.responses}/{campaign.sent} responses
                    </div>
                  )}
                  
                  <div className="flex items-center">
                    <Activity className="h-4 w-4 mr-1" />
                    {campaign.lastActivity}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Upcoming Tasks</h3>
            <Link to="/analytics" className="text-primary hover:text-blue-400 text-sm flex items-center">
              View all <ArrowUpRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="border border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white">{task.title}</h4>
                  <span className={`px-2 py-1 rounded-md text-xs ${
                    task.priority === 'high' 
                      ? 'bg-red-500 bg-opacity-20 text-red-400'
                      : 'bg-yellow-500 bg-opacity-20 text-yellow-400'
                  }`}>
                    {task.priority}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {task.dueDate}
                  </div>
                  <div className="capitalize">{task.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/campaigns" className="card hover:bg-gray-800 transition-colors duration-150">
          <div className="flex items-center space-x-4">
            <div className="bg-primary bg-opacity-20 p-3 rounded-lg">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-white">Launch Campaign</h4>
              <p className="text-sm text-gray-400">Start a new outbound or content campaign</p>
            </div>
          </div>
        </Link>

        <Link to="/marketplace" className="card hover:bg-gray-800 transition-colors duration-150">
          <div className="flex items-center space-x-4">
            <div className="bg-accent bg-opacity-20 p-3 rounded-lg">
              <Users className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h4 className="font-medium text-white">Find Marketers</h4>
              <p className="text-sm text-gray-400">Browse scientist-vetted marketing experts</p>
            </div>
          </div>
        </Link>

        <Link to="/analytics" className="card hover:bg-gray-800 transition-colors duration-150">
          <div className="flex items-center space-x-4">
            <div className="bg-yellow-500 bg-opacity-20 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-yellow-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">View Analytics</h4>
              <p className="text-sm text-gray-400">Track ROI and campaign performance</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default DashboardPage