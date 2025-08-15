import React, { useState } from 'react'
import { Calendar, Download, Filter, TrendingUp, TrendingDown, Target, Mail, FileText, DollarSign } from 'lucide-react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('30d')

  const metrics = [
    {
      name: 'Campaign ROI',
      value: '340%',
      change: '+23%',
      changeType: 'positive',
      icon: DollarSign,
      description: 'Return on marketing investment'
    },
    {
      name: 'Email Open Rate',
      value: '28.4%',
      change: '+2.1%',
      changeType: 'positive',
      icon: Mail,
      description: 'vs. biotech industry avg (26.3%)'
    },
    {
      name: 'Content Engagement',
      value: '45.2%',
      change: '-1.3%',
      changeType: 'negative',
      icon: FileText,
      description: 'Average time on content pages'
    },
    {
      name: 'Lead Quality Score',
      value: '8.7/10',
      change: '+0.5',
      changeType: 'positive',
      icon: Target,
      description: 'Based on prospect qualification'
    }
  ]

  const campaignPerformanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Outbound Campaigns',
        data: [120, 180, 150, 220, 280, 340],
        borderColor: 'hsl(210, 90%, 55%)',
        backgroundColor: 'hsl(210, 90%, 55%, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Content Campaigns',
        data: [80, 120, 140, 160, 200, 240],
        borderColor: 'hsl(160, 70%, 45%)',
        backgroundColor: 'hsl(160, 70%, 45%, 0.1)',
        tension: 0.4,
      }
    ]
  }

  const responseRateData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Response Rate %',
        data: [18, 22, 24, 28],
        backgroundColor: 'hsl(160, 70%, 45%)',
        borderColor: 'hsl(160, 70%, 45%)',
        borderWidth: 1,
      }
    ]
  }

  const audienceBreakdownData = {
    labels: ['Biotech Founders', 'R&D Leaders', 'Investors', 'Procurement', 'Other'],
    datasets: [
      {
        data: [35, 25, 20, 15, 5],
        backgroundColor: [
          'hsl(210, 90%, 55%)',
          'hsl(160, 70%, 45%)',
          'hsl(50, 90%, 55%)',
          'hsl(280, 70%, 55%)',
          'hsl(0, 70%, 55%)'
        ],
        borderWidth: 0,
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'rgb(156, 163, 175)'
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: 'rgb(156, 163, 175)'
        },
        grid: {
          color: 'rgba(156, 163, 175, 0.1)'
        }
      },
      y: {
        ticks: {
          color: 'rgb(156, 163, 175)'
        },
        grid: {
          color: 'rgba(156, 163, 175, 0.1)'
        }
      }
    }
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'rgb(156, 163, 175)',
          usePointStyle: true,
          padding: 20
        }
      }
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-2">Analytics & ROI</h1>
          <p className="text-gray-400">Track performance metrics and campaign ROI across all channels</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.name} className="card">
              <div className="flex items-center justify-between mb-2">
                <div className="bg-primary bg-opacity-20 p-2 rounded-lg">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  metric.changeType === 'positive' ? 'text-accent' : 'text-red-400'
                }`}>
                  {metric.changeType === 'positive' ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  <span>{metric.change}</span>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold text-white mb-1">{metric.value}</h3>
                <p className="text-sm text-gray-400">{metric.name}</p>
                <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Campaign Performance */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Campaign Performance</h3>
            <button className="text-gray-400 hover:text-white">
              <Filter className="h-5 w-5" />
            </button>
          </div>
          <div className="h-64">
            <Line data={campaignPerformanceData} options={chartOptions} />
          </div>
        </div>

        {/* Response Rates */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Weekly Response Rates</h3>
            <button className="text-gray-400 hover:text-white">
              <Filter className="h-5 w-5" />
            </button>
          </div>
          <div className="h-64">
            <Bar data={responseRateData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Audience Breakdown */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-6">Audience Breakdown</h3>
          <div className="h-64">
            <Doughnut data={audienceBreakdownData} options={doughnutOptions} />
          </div>
        </div>

        {/* Top Performing Content */}
        <div className="card lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-6">Top Performing Content</h3>
          <div className="space-y-4">
            {[
              { title: 'CRISPR Gene Editing Market Guide', views: 1205, conversions: 89, type: 'Whitepaper' },
              { title: 'FDA Approval Pathways 2024', views: 890, conversions: 67, type: 'Blog Post' },
              { title: 'Biotech Funding Landscape', views: 756, conversions: 52, type: 'Case Study' },
              { title: 'Precision Medicine Strategies', views: 623, conversions: 41, type: 'Thought Leadership' }
            ].map((content, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
                <div>
                  <h4 className="font-medium text-white">{content.title}</h4>
                  <p className="text-sm text-gray-400">{content.type}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-white">{content.views} views</div>
                  <div className="text-sm text-accent">{content.conversions} conversions</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage