import React, { useState } from 'react'
import { Plus, Search, Filter, FileText, Download, Eye, Edit, MoreVertical } from 'lucide-react'
import ContentEditor from '../components/ContentEditor'

const ContentPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [contentAssets] = useState([
    {
      id: '1',
      title: 'CRISPR Gene Editing: Market Opportunities for Biotech Startups',
      type: 'whitepaper',
      status: 'published',
      author: 'Dr. Jane Smith',
      publicationDate: '2024-01-15',
      downloads: 342,
      views: 1205,
      topic: 'Gene Editing'
    },
    {
      id: '2',
      title: 'Navigating FDA Approval Pathways for Novel Therapeutics',
      type: 'blog_post',
      status: 'draft',
      author: 'Dr. Michael Chen',
      publicationDate: null,
      downloads: 0,
      views: 0,
      topic: 'Regulatory Affairs'
    },
    {
      id: '3',
      title: 'Biotech Funding Landscape 2024: What Investors Want',
      type: 'case_study',
      status: 'published',
      author: 'Dr. Sarah Johnson',
      publicationDate: '2024-01-10',
      downloads: 156,
      views: 890,
      topic: 'Funding'
    },
    {
      id: '4',
      title: 'Precision Medicine: Commercial Strategies for Personalized Therapies',
      type: 'thought_leadership',
      status: 'review',
      author: 'Dr. Robert Davis',
      publicationDate: null,
      downloads: 0,
      views: 0,
      topic: 'Precision Medicine'
    }
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'published':
        return 'bg-accent bg-opacity-20 text-accent'
      case 'draft':
        return 'bg-yellow-500 bg-opacity-20 text-yellow-400'
      case 'review':
        return 'bg-blue-500 bg-opacity-20 text-blue-400'
      case 'archived':
        return 'bg-gray-500 bg-opacity-20 text-gray-400'
      default:
        return 'bg-gray-500 bg-opacity-20 text-gray-400'
    }
  }

  const getTypeIcon = (type) => {
    return <FileText className="h-5 w-5" />
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Not published'
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-2">Content Library</h1>
          <p className="text-gray-400">Manage your science-accurate content assets and publications</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Content</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search content..."
            className="input-field pl-10 w-full"
          />
        </div>
        <select className="input-field">
          <option value="">All Types</option>
          <option value="whitepaper">Whitepapers</option>
          <option value="blog_post">Blog Posts</option>
          <option value="case_study">Case Studies</option>
          <option value="thought_leadership">Thought Leadership</option>
        </select>
        <button className="btn-secondary flex items-center space-x-2">
          <Filter className="h-5 w-5" />
          <span>Filter</span>
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {contentAssets.map((content) => (
          <div key={content.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-accent bg-opacity-20 p-2 rounded-lg">
                  {getTypeIcon(content.type)}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-white text-sm leading-tight">{content.title}</h3>
                  <p className="text-sm text-gray-400 capitalize mt-1">{content.type.replace('_', ' ')}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Status</span>
                <span className={`px-2 py-1 rounded-md text-xs ${getStatusColor(content.status)}`}>
                  {content.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Author</span>
                <span className="text-sm text-white">{content.author}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Topic</span>
                <span className="text-sm text-white">{content.topic}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Published</span>
                <span className="text-sm text-white">{formatDate(content.publicationDate)}</span>
              </div>

              {content.status === 'published' && (
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-700">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Eye className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-white">{content.views}</span>
                    </div>
                    <span className="text-xs text-gray-400">Views</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Download className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-white">{content.downloads}</span>
                    </div>
                    <span className="text-xs text-gray-400">Downloads</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex space-x-2">
              <button className="btn-secondary text-sm px-3 py-2 flex-1 flex items-center justify-center space-x-1">
                <Eye className="h-4 w-4" />
                <span>Preview</span>
              </button>
              <button className="btn-primary text-sm px-3 py-2 flex-1 flex items-center justify-center space-x-1">
                <Edit className="h-4 w-4" />
                <span>Edit</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Content Modal */}
      {showCreateModal && (
        <ContentEditor
          onClose={() => setShowCreateModal(false)}
          onSave={(contentData) => {
            console.log('Creating content:', contentData)
            setShowCreateModal(false)
          }}
        />
      )}
    </div>
  )
}

export default ContentPage