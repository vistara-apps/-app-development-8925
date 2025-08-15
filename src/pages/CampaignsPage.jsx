import React, { useState } from 'react'
import { Plus, Filter, Search, Target, FileText, Users, MoreVertical } from 'lucide-react'
import CampaignEditor from '../components/CampaignEditor'

const CampaignsPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [campaigns] = useState([
    {
      id: '1',
      name: 'Q4 Outbound - Biotech VCs',
      type: 'outbound',
      status: 'active',
      budget: 5000,
      responses: 18,
      sent: 120,
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      marketer: 'Dr. Jane Smith'
    },
    {
      id: '2',
      name: 'Thought Leadership - CRISPR',
      type: 'content',
      status: 'draft',
      budget: 3000,
      responses: 0,
      sent: 0,
      startDate: '2024-01-20',
      endDate: '2024-02-20',
      marketer: 'Dr. Michael Chen'
    },
    {
      id: '3',
      name: 'Partnership Outreach - Pharma',
      type: 'outbound',
      status: 'completed',
      budget: 8000,
      responses: 34,
      sent: 200,
      startDate: '2023-12-01',
      endDate: '2024-01-01',
      marketer: 'Dr. Sarah Johnson'
    }
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-accent bg-opacity-20 text-accent'
      case 'draft':
        return 'bg-yellow-500 bg-opacity-20 text-yellow-400'
      case 'completed':
        return 'bg-gray-500 bg-opacity-20 text-gray-400'
      case 'paused':
        return 'bg-red-500 bg-opacity-20 text-red-400'
      default:
        return 'bg-gray-500 bg-opacity-20 text-gray-400'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'outbound':
        return <Target className="h-5 w-5" />
      case 'content':
        return <FileText className="h-5 w-5" />
      default:
        return <Target className="h-5 w-5" />
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-2">Campaigns</h1>
          <p className="text-gray-400">Manage your outbound and content marketing campaigns</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Campaign</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search campaigns..."
            className="input-field pl-10 w-full"
          />
        </div>
        <button className="btn-secondary flex items-center space-x-2">
          <Filter className="h-5 w-5" />
          <span>Filter</span>
        </button>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-primary bg-opacity-20 p-2 rounded-lg">
                  {getTypeIcon(campaign.type)}
                </div>
                <div>
                  <h3 className="font-medium text-white">{campaign.name}</h3>
                  <p className="text-sm text-gray-400 capitalize">{campaign.type} campaign</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Status</span>
                <span className={`px-2 py-1 rounded-md text-xs ${getStatusColor(campaign.status)}`}>
                  {campaign.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Budget</span>
                <span className="text-sm text-white">${campaign.budget.toLocaleString()}</span>
              </div>

              {campaign.type === 'outbound' && campaign.sent > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Response Rate</span>
                  <span className="text-sm text-white">
                    {((campaign.responses / campaign.sent) * 100).toFixed(1)}%
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Marketer</span>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-white">{campaign.marketer}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-700">
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>Start: {new Date(campaign.startDate).toLocaleDateString()}</span>
                  <span>End: {new Date(campaign.endDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex space-x-2">
              <button className="btn-secondary text-sm px-3 py-2 flex-1">
                View Details
              </button>
              {campaign.status === 'draft' && (
                <button className="btn-primary text-sm px-3 py-2 flex-1">
                  Launch
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <CampaignEditor
          onClose={() => setShowCreateModal(false)}
          onSave={(campaignData) => {
            console.log('Creating campaign:', campaignData)
            setShowCreateModal(false)
          }}
        />
      )}
    </div>
  )
}

export default CampaignsPage