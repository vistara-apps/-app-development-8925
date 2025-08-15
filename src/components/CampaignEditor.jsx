import React, { useState } from 'react'
import { X, Target, FileText, Calendar, DollarSign, Users } from 'lucide-react'

const CampaignEditor = ({ onClose, onSave, campaign = null }) => {
  const [formData, setFormData] = useState({
    name: campaign?.name || '',
    type: campaign?.type || 'outbound',
    budget: campaign?.budget || '',
    startDate: campaign?.startDate || '',
    endDate: campaign?.endDate || '',
    targetPersonas: campaign?.targetPersonas || '',
    description: campaign?.description || '',
    objectives: campaign?.objectives || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      <div className="relative bg-surface rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">
            {campaign ? 'Edit Campaign' : 'Create New Campaign'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campaign Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Campaign Type
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className={`
                flex items-center p-4 border rounded-lg cursor-pointer transition-colors
                ${formData.type === 'outbound' 
                  ? 'border-primary bg-primary bg-opacity-10' 
                  : 'border-gray-600 hover:border-gray-500'
                }
              `}>
                <input
                  type="radio"
                  name="type"
                  value="outbound"
                  checked={formData.type === 'outbound'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <Target className="h-6 w-6 text-primary mr-3" />
                <div>
                  <div className="font-medium text-white">Outbound Campaign</div>
                  <div className="text-sm text-gray-400">Email, LinkedIn, calls</div>
                </div>
              </label>

              <label className={`
                flex items-center p-4 border rounded-lg cursor-pointer transition-colors
                ${formData.type === 'content' 
                  ? 'border-accent bg-accent bg-opacity-10' 
                  : 'border-gray-600 hover:border-gray-500'
                }
              `}>
                <input
                  type="radio"
                  name="type"
                  value="content"
                  checked={formData.type === 'content'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <FileText className="h-6 w-6 text-accent mr-3" />
                <div>
                  <div className="font-medium text-white">Content Campaign</div>
                  <div className="text-sm text-gray-400">Blog posts, whitepapers</div>
                </div>
              </label>
            </div>
          </div>

          {/* Campaign Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Campaign Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field w-full"
              placeholder="Enter campaign name"
              required
            />
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Start Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="input-field pl-10 w-full"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                End Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="input-field pl-10 w-full"
                  required
                />
              </div>
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Budget
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="input-field pl-10 w-full"
                placeholder="Enter budget amount"
                required
              />
            </div>
          </div>

          {/* Target Personas */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Target Personas
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <textarea
                name="targetPersonas"
                value={formData.targetPersonas}
                onChange={handleChange}
                className="input-field pl-10 w-full h-24 resize-none"
                placeholder="Describe your target audience (e.g., biotech founders, R&D leaders, procurement teams)"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Campaign Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field w-full h-24 resize-none"
              placeholder="Describe the campaign goals and approach"
              required
            />
          </div>

          {/* Objectives */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Key Objectives
            </label>
            <textarea
              name="objectives"
              value={formData.objectives}
              onChange={handleChange}
              className="input-field w-full h-24 resize-none"
              placeholder="List the main objectives for this campaign"
              required
            />
          </div>

          {/* Actions */}
          <div className="flex space-x-4 pt-6 border-t border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              {campaign ? 'Update Campaign' : 'Create Campaign'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CampaignEditor