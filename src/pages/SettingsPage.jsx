import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  User, 
  Bell, 
  CreditCard, 
  Shield, 
  Building,
  Mail,
  Phone,
  Globe,
  Save,
  AlertTriangle
} from 'lucide-react'

const SettingsPage = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    companyName: '',
    website: '',
    industry: 'biotech',
    teamSize: '1-10',
    bio: ''
  })

  const [notifications, setNotifications] = useState({
    emailCampaigns: true,
    emailContent: true,
    emailROI: false,
    pushCampaigns: true,
    pushContent: false,
    pushROI: true
  })

  const [subscription] = useState({
    plan: 'Professional',
    status: 'Active',
    nextBilling: '2024-02-15',
    amount: '$299/month'
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'security', name: 'Security', icon: Shield }
  ]

  const handleProfileSubmit = (e) => {
    e.preventDefault()
    console.log('Updating profile:', profileData)
    // Here you would make an API call to update the profile
  }

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className="input-field pl-10 w-full"
                  placeholder="Enter your full name"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                  className="input-field pl-10 w-full"
                  placeholder="Enter your email"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  className="input-field pl-10 w-full"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Company Website
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="url"
                  value={profileData.website}
                  onChange={(e) => setProfileData({...profileData, website: e.target.value})}
                  className="input-field pl-10 w-full"
                  placeholder="https://yourcompany.com"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Company Name
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={profileData.companyName}
                onChange={(e) => setProfileData({...profileData, companyName: e.target.value})}
                className="input-field pl-10 w-full"
                placeholder="Enter your company name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Industry Focus
              </label>
              <select
                value={profileData.industry}
                onChange={(e) => setProfileData({...profileData, industry: e.target.value})}
                className="input-field w-full"
              >
                <option value="biotech">Biotechnology</option>
                <option value="pharma">Pharmaceuticals</option>
                <option value="medtech">Medical Technology</option>
                <option value="diagnostics">Diagnostics</option>
                <option value="digital-health">Digital Health</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Team Size
              </label>
              <select
                value={profileData.teamSize}
                onChange={(e) => setProfileData({...profileData, teamSize: e.target.value})}
                className="input-field w-full"
              >
                <option value="1-10">1-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="200+">200+ employees</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bio
            </label>
            <textarea
              value={profileData.bio}
              onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
              className="input-field w-full h-24 resize-none"
              placeholder="Tell us about your company and marketing goals"
            />
          </div>

          <button type="submit" className="btn-primary flex items-center space-x-2">
            <Save className="h-5 w-5" />
            <span>Save Changes</span>
          </button>
        </form>
      </div>
    </div>
  )

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Email Notifications</h3>
        <div className="space-y-4">
          {[
            { key: 'emailCampaigns', label: 'Campaign Updates', description: 'Get notified about campaign progress and results' },
            { key: 'emailContent', label: 'Content Reviews', description: 'Receive alerts when content is ready for review' },
            { key: 'emailROI', label: 'ROI Reports', description: 'Weekly and monthly performance summaries' }
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
              <div>
                <h4 className="font-medium text-white">{item.label}</h4>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => handleNotificationChange(item.key)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Push Notifications</h3>
        <div className="space-y-4">
          {[
            { key: 'pushCampaigns', label: 'Campaign Updates', description: 'Real-time notifications for important campaign events' },
            { key: 'pushContent', label: 'Content Reviews', description: 'Immediate alerts for content review requests' },
            { key: 'pushROI', label: 'Performance Alerts', description: 'Notifications for significant performance changes' }
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
              <div>
                <h4 className="font-medium text-white">{item.label}</h4>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => handleNotificationChange(item.key)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderBillingTab = () => (
    <div className="space-y-6">
      <div className="card bg-gray-800 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Current Plan</h3>
            <p className="text-gray-400">You are currently on the Professional plan</p>
          </div>
          <span className="bg-accent bg-opacity-20 text-accent px-3 py-1 rounded-full text-sm">
            {subscription.status}
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-400">Plan</p>
            <p className="text-lg font-semibold text-white">{subscription.plan}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Amount</p>
            <p className="text-lg font-semibold text-white">{subscription.amount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Next Billing</p>
            <p className="text-lg font-semibold text-white">{subscription.nextBilling}</p>
          </div>
        </div>
        
        <div className="flex space-x-4 mt-6">
          <button className="btn-primary">Upgrade Plan</button>
          <button className="btn-secondary">Update Payment Method</button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Billing History</h3>
        <div className="space-y-3">
          {[
            { date: '2024-01-15', amount: '$299.00', status: 'Paid', invoice: 'INV-001' },
            { date: '2023-12-15', amount: '$299.00', status: 'Paid', invoice: 'INV-002' },
            { date: '2023-11-15', amount: '$299.00', status: 'Paid', invoice: 'INV-003' }
          ].map((bill, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
              <div className="flex items-center space-x-4">
                <div>
                  <p className="font-medium text-white">{bill.invoice}</p>
                  <p className="text-sm text-gray-400">{bill.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-white">{bill.amount}</span>
                <span className="bg-accent bg-opacity-20 text-accent px-2 py-1 rounded text-sm">
                  {bill.status}
                </span>
                <button className="text-primary hover:text-blue-400 text-sm">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Password & Security</h3>
        <div className="space-y-4">
          <div className="card bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-30">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-6 w-6 text-yellow-400" />
              <div>
                <h4 className="font-medium text-yellow-400">Security Recommendation</h4>
                <p className="text-sm text-yellow-300">Enable two-factor authentication for better account security</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <button className="btn-primary w-full">Change Password</button>
              <button className="btn-secondary w-full">Enable 2FA</button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-white mb-2">Active Sessions</h4>
                <div className="space-y-2">
                  <div className="p-3 border border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-white">Current Session</p>
                        <p className="text-xs text-gray-400">San Francisco, CA • Chrome</p>
                      </div>
                      <span className="text-xs text-accent">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Data & Privacy</h3>
        <div className="space-y-4">
          <button className="btn-secondary w-full md:w-auto">Download My Data</button>
          <button className="btn-secondary w-full md:w-auto text-red-400 hover:bg-red-900">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150
                      ${activeTab === tab.id 
                        ? 'bg-primary text-white' 
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }
                    `}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {tab.name}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="card">
            {activeTab === 'profile' && renderProfileTab()}
            {activeTab === 'notifications' && renderNotificationsTab()}
            {activeTab === 'billing' && renderBillingTab()}
            {activeTab === 'security' && renderSecurityTab()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage