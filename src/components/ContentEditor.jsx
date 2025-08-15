import React, { useState } from 'react'
import { X, FileText, User, Tag, Target } from 'lucide-react'

const ContentEditor = ({ onClose, onSave, content = null }) => {
  const [formData, setFormData] = useState({
    title: content?.title || '',
    type: content?.type || 'blog_post',
    topic: content?.topic || '',
    author: content?.author || '',
    targetAudience: content?.targetAudience || '',
    outline: content?.outline || '',
    keyMessages: content?.keyMessages || '',
    scientificReferences: content?.scientificReferences || '',
    callToAction: content?.callToAction || ''
  })

  const contentTypes = [
    { value: 'blog_post', label: 'Blog Post', description: 'Engaging articles for thought leadership' },
    { value: 'whitepaper', label: 'Whitepaper', description: 'In-depth technical documents' },
    { value: 'case_study', label: 'Case Study', description: 'Real-world success stories' },
    { value: 'thought_leadership', label: 'Thought Leadership', description: 'Industry insights and perspectives' }
  ]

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
      
      <div className="relative bg-surface rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">
            {content ? 'Edit Content' : 'Create New Content'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Content Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Content Type
            </label>
            <div className="grid grid-cols-2 gap-4">
              {contentTypes.map((type) => (
                <label key={type.value} className={`
                  flex items-center p-4 border rounded-lg cursor-pointer transition-colors
                  ${formData.type === type.value 
                    ? 'border-accent bg-accent bg-opacity-10' 
                    : 'border-gray-600 hover:border-gray-500'
                  }
                `}>
                  <input
                    type="radio"
                    name="type"
                    value={type.value}
                    checked={formData.type === type.value}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <FileText className="h-6 w-6 text-accent mr-3" />
                  <div>
                    <div className="font-medium text-white">{type.label}</div>
                    <div className="text-sm text-gray-400">{type.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Content Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input-field w-full"
              placeholder="Enter content title"
              required
            />
          </div>

          {/* Topic and Author */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Scientific Topic
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="input-field pl-10 w-full"
                  placeholder="e.g., Gene Editing, Drug Discovery"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Author
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  className="input-field pl-10 w-full"
                  placeholder="Content author name"
                  required
                />
              </div>
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Target Audience
            </label>
            <div className="relative">
              <Target className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <textarea
                name="targetAudience"
                value={formData.targetAudience}
                onChange={handleChange}
                className="input-field pl-10 w-full h-20 resize-none"
                placeholder="Describe the target audience (e.g., biotech executives, researchers, investors)"
                required
              />
            </div>
          </div>

          {/* Content Outline */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Content Outline
            </label>
            <textarea
              name="outline"
              value={formData.outline}
              onChange={handleChange}
              className="input-field w-full h-32 resize-none"
              placeholder="Outline the main sections and key points to cover"
              required
            />
          </div>

          {/* Key Messages */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Key Messages
            </label>
            <textarea
              name="keyMessages"
              value={formData.keyMessages}
              onChange={handleChange}
              className="input-field w-full h-24 resize-none"
              placeholder="List the main messages and takeaways"
              required
            />
          </div>

          {/* Scientific References */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Scientific References
            </label>
            <textarea
              name="scientificReferences"
              value={formData.scientificReferences}
              onChange={handleChange}
              className="input-field w-full h-24 resize-none"
              placeholder="List relevant scientific papers, studies, or data sources"
            />
          </div>

          {/* Call to Action */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Call to Action
            </label>
            <textarea
              name="callToAction"
              value={formData.callToAction}
              onChange={handleChange}
              className="input-field w-full h-20 resize-none"
              placeholder="Describe the desired action readers should take"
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
              className="btn-accent flex-1"
            >
              {content ? 'Update Content' : 'Create Content'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContentEditor