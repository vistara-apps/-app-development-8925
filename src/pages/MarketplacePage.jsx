import React, { useState } from 'react'
import { Search, Filter, Star, Award, MapPin, Clock, User, ChevronRight } from 'lucide-react'

const MarketplacePage = () => {
  const [marketers] = useState([
    {
      id: '1',
      name: 'Dr. Jane Smith',
      title: 'Senior Biotech Marketing Strategist',
      domainExpertise: ['Gene Therapy', 'CRISPR', 'Regulatory Affairs'],
      experienceYears: 8,
      rating: 4.9,
      reviewCount: 23,
      location: 'San Francisco, CA',
      availability: 'Available',
      hourlyRate: 150,
      projectsCompleted: 47,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      bio: 'Former Genentech marketing lead with deep expertise in gene therapy commercialization.',
      specialties: ['Go-to-market strategy', 'Scientific content', 'Regulatory communications']
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      title: 'Biotech Content & Communications Expert',
      domainExpertise: ['Drug Discovery', 'Oncology', 'Clinical Trials'],
      experienceYears: 6,
      rating: 4.8,
      reviewCount: 31,
      location: 'Boston, MA',
      availability: 'Available',
      hourlyRate: 135,
      projectsCompleted: 62,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      bio: 'PhD in Molecular Biology with 6 years at Pfizer leading scientific communications.',
      specialties: ['Scientific writing', 'Thought leadership', 'Conference strategy']
    },
    {
      id: '3',
      name: 'Dr. Sarah Johnson',
      title: 'Biotech Sales & Outreach Specialist',
      domainExpertise: ['Medical Devices', 'Diagnostics', 'Digital Health'],
      experienceYears: 10,
      rating: 4.9,
      reviewCount: 18,
      location: 'Seattle, WA',
      availability: 'Busy until Mar 2024',
      hourlyRate: 175,
      projectsCompleted: 38,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      bio: 'Former VP of Sales at biotech startup with successful exit. Expert in B2B outreach.',
      specialties: ['Sales strategy', 'Lead generation', 'Partnership development']
    },
    {
      id: '4',
      name: 'Dr. Robert Davis',
      title: 'Biotech Marketing Analytics & ROI Expert',
      domainExpertise: ['Data Analytics', 'Marketing Attribution', 'ROI Optimization'],
      experienceYears: 12,
      rating: 4.7,
      reviewCount: 25,
      location: 'New York, NY',
      availability: 'Available',
      hourlyRate: 165,
      projectsCompleted: 33,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      bio: 'Former McKinsey consultant specializing in biotech marketing analytics and ROI measurement.',
      specialties: ['Marketing analytics', 'ROI measurement', 'Performance optimization']
    }
  ])

  const [filters, setFilters] = useState({
    expertise: '',
    availability: '',
    priceRange: '',
    rating: ''
  })

  const getAvailabilityColor = (availability) => {
    if (availability === 'Available') {
      return 'bg-accent bg-opacity-20 text-accent'
    }
    return 'bg-yellow-500 bg-opacity-20 text-yellow-400'
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'
        }`}
      />
    ))
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white mb-2">Marketer Marketplace</h1>
        <p className="text-gray-400">Find scientist-vetted marketing professionals with biotech domain expertise</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, expertise, or specialty..."
            className="input-field pl-10 w-full"
          />
        </div>
        
        <div className="flex gap-4">
          <select className="input-field">
            <option value="">All Expertise</option>
            <option value="gene-therapy">Gene Therapy</option>
            <option value="drug-discovery">Drug Discovery</option>
            <option value="medical-devices">Medical Devices</option>
            <option value="diagnostics">Diagnostics</option>
          </select>
          
          <select className="input-field">
            <option value="">Any Availability</option>
            <option value="available">Available Now</option>
            <option value="busy">Busy</option>
          </select>
          
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Marketers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {marketers.map((marketer) => (
          <div key={marketer.id} className="card">
            <div className="flex items-start space-x-4">
              <img
                src={marketer.avatar}
                alt={marketer.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-white">{marketer.name}</h3>
                    <p className="text-sm text-gray-400">{marketer.title}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-xs ${getAvailabilityColor(marketer.availability)}`}>
                    {marketer.availability}
                  </span>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-1">
                    {renderStars(marketer.rating)}
                    <span className="text-sm text-gray-400 ml-1">
                      {marketer.rating} ({marketer.reviewCount})
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-400">
                    <MapPin className="h-4 w-4 mr-1" />
                    {marketer.location}
                  </div>
                </div>

                <p className="text-sm text-gray-300 mb-4">{marketer.bio}</p>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Domain Expertise</p>
                    <div className="flex flex-wrap gap-1">
                      {marketer.domainExpertise.map((domain, index) => (
                        <span key={index} className="px-2 py-1 bg-primary bg-opacity-20 text-primary text-xs rounded">
                          {domain}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 mb-1">Specialties</p>
                    <div className="flex flex-wrap gap-1">
                      {marketer.specialties.map((specialty, index) => (
                        <span key={index} className="px-2 py-1 bg-accent bg-opacity-20 text-accent text-xs rounded">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-700">
                    <div className="text-center">
                      <div className="text-sm font-medium text-white">{marketer.experienceYears}</div>
                      <div className="text-xs text-gray-400">Years Exp.</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-white">{marketer.projectsCompleted}</div>
                      <div className="text-xs text-gray-400">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-white">${marketer.hourlyRate}/hr</div>
                      <div className="text-xs text-gray-400">Rate</div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button className="btn-secondary flex-1 text-sm">
                    View Profile
                  </button>
                  <button className="btn-primary flex-1 text-sm flex items-center justify-center space-x-1">
                    <span>Hire Now</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <button className="btn-secondary">
          Load More Marketers
        </button>
      </div>
    </div>
  )
}

export default MarketplacePage