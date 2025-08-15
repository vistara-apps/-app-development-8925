import React, { useState, useEffect } from 'react'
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
  MessageSquare,
  CheckCircle,
  Clock,
  Filter,
  RefreshCw
} from 'lucide-react'
import DataChart from '../components/DataChart'
import SkeletonLoader from '../components/SkeletonLoader'
import { useToast } from '../contexts/ToastContext'

const DashboardPage = () => {
  const { success } = useToast()
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')
  const [chartData, setChartData] = useState(null)
  
  // Mock data loading
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Generate chart data based on time range
      generateChartData(timeRange)
      
      setLoading(false)
      success('Dashboard data refreshed')
    }
    
    loadData()
  }, [timeRange, success])
  
  const generateChartData = (range) => {
    let labels = []
    let campaignData = []
    let responseData = []
    
    // Generate different data based on selected time range
    if (range === '7d') {
      labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      campaignData = [3, 5, 4, 7, 6, 5, 8]
      responseData = [1, 2, 1, 3, 2, 1, 4]
    } else if (range === '30d') {
      labels = Array.from({ length: 10 }, (_, i) => `Week ${i + 1}`)
      campaignData = [12, 19, 15, 22, 18, 24, 25, 20, 18, 22]
      responseData = [5, 8, 6, 9, 7, 10, 11, 8, 7, 9]
    } else if (range === '90d') {
      labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
      campaignData = [30, 45, 38, 55, 48, 60]
      responseData = [12, 18, 15, 22, 19, 25]
    }
    
    setChartData({
      labels,
      datasets: [
        {
          label: 'Campaigns',
          data: campaignData,
          borderColor: 'rgba(59, 130, 246, 1)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Responses',
          data: responseData,
          borderColor: 'rgba(16, 185, 129, 1)',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderWidth: 2,
          tension: 0.4,
          fill: true
        }
      ]
    })
  }
  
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
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header with actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's what's happening with your biotech marketing.</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <div className="relative">
            <button className="btn btn-sm btn-outline flex items-center">
              <Filter className="h-4 w-4 mr-2" />
              <span>Filter</span>
            </button>
          </div>
          <button 
            className="btn btn-sm btn-outline flex items-center"
            onClick={() => {
              setLoading(true)
              setTimeout(() => {
                generateChartData(timeRange)
                setLoading(false)
                success('Dashboard refreshed')
              }, 800)
            }}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{stat.name}</p>
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="text-sm text-accent mt-1 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {stat.change}
                  </p>
                </div>
                <div className="bg-primary bg-opacity-20 p-3 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Performance Chart */}
      <div className="mb-8">
        <div className="card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h3 className="text-lg font-semibold text-white mb-2 sm:mb-0">Campaign Performance</h3>
            <div className="flex space-x-1 bg-surface-dark rounded-lg p-1">
              <button 
                className={`px-3 py-1 text-xs rounded-md transition-colors ${timeRange === '7d' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
                onClick={() => setTimeRange('7d')}
              >
                7D
              </button>
              <button 
                className={`px-3 py-1 text-xs rounded-md transition-colors ${timeRange === '30d' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
                onClick={() => setTimeRange('30d')}
              >
                30D
              </button>
              <button 
                className={`px-3 py-1 text-xs rounded-md transition-colors ${timeRange === '90d' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
                onClick={() => setTimeRange('90d')}
              >
                90D
              </button>
            </div>
          </div>
          
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <SkeletonLoader type="card" className="w-full h-full" />
            </div>
          ) : (
            <div className="h-64">
              {chartData && <DataChart type="line" data={chartData} height={250} />}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Campaigns */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Campaigns</h3>
            <Link to="/campaigns" className="text-primary hover:text-primary-light text-sm flex items-center">
              View all <ArrowUpRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {loading ? (
              <SkeletonLoader type="card" count={3} />
            ) : (
              recentCampaigns.map((campaign) => (
                <div key={campaign.id} className="border border-gray-700 rounded-lg p-4 hover:bg-surface-light transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{campaign.name}</h4>
                    <span className={`badge ${
                      campaign.status === 'active' 
                        ? 'badge-accent'
                        : campaign.status === 'draft'
                        ? 'badge-warning'
                        : 'badge-gray'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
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
              ))
            )}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Upcoming Tasks</h3>
            <Link to="/analytics" className="text-primary hover:text-primary-light text-sm flex items-center">
              View all <ArrowUpRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {loading ? (
              <SkeletonLoader type="card" count={3} />
            ) : (
              upcomingTasks.map((task) => (
                <div key={task.id} className="border border-gray-700 rounded-lg p-4 hover:bg-surface-light transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{task.title}</h4>
                    <span className={`badge ${
                      task.priority === 'high' 
                        ? 'badge-error'
                        : 'badge-warning'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {task.dueDate}
                    </div>
                    <div className="flex items-center">
                      {task.type === 'content' ? (
                        <FileText className="h-4 w-4 mr-1" />
                      ) : task.type === 'campaign' ? (
                        <Target className="h-4 w-4 mr-1" />
                      ) : (
                        <TrendingUp className="h-4 w-4 mr-1" />
                      )}
                      <span className="capitalize">{task.type}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/campaigns" className="card card-hover transition-all duration-200 hover:translate-y-[-4px]">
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

        <Link to="/marketplace" className="card card-hover transition-all duration-200 hover:translate-y-[-4px]">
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

        <Link to="/analytics" className="card card-hover transition-all duration-200 hover:translate-y-[-4px]">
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

