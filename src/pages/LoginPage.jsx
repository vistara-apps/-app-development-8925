import React, { useState, useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useToast } from '../contexts/ToastContext'
import { Microscope, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react'

const LoginPage = () => {
  const { user, login } = useAuth()
  const { error: toastError, success } = useToast()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    // Validate form when fields are touched
    const validateForm = () => {
      const newErrors = {}
      
      if (touched.email && !formData.email) {
        newErrors.email = 'Email is required'
      } else if (touched.email && !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid'
      }
      
      if (touched.password && !formData.password) {
        newErrors.password = 'Password is required'
      } else if (touched.password && formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters'
      }
      
      setErrors(newErrors)
      return Object.keys(newErrors).length === 0
    }
    
    validateForm()
  }, [formData, touched])

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Mark all fields as touched to show validation errors
    setTouched({
      email: true,
      password: true
    })
    
    // Check if form is valid
    const isValid = Object.keys(errors).length === 0 && formData.email && formData.password
    
    if (!isValid) {
      return
    }
    
    setLoading(true)
    setFormError('')

    try {
      const result = await login(formData.email, formData.password)
      
      if (!result.success) {
        setFormError(result.error)
        toastError(result.error || 'Failed to sign in')
      } else {
        success('Successfully signed in!')
      }
    } catch (error) {
      setFormError('An unexpected error occurred')
      toastError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched({
      ...touched,
      [name]: true
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg to-surface px-4 py-8 animate-fade-in">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Microscope className="h-10 w-10 text-accent" />
            <span className="text-2xl font-bold text-white">BioMarketer Studio</span>
          </div>
          <h2 className="text-xl text-gray-300">Science-led outreach platform</h2>
        </div>

        <div className="card animate-slide-up">
          <h1 className="text-2xl font-bold text-white mb-6 text-center">Sign In</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`input-field pl-10 ${errors.email ? 'input-error' : ''}`}
                  placeholder="Enter your email"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </div>
              {errors.email && touched.email && (
                <div id="email-error" className="error-message flex items-center mt-1">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.email}
                </div>
              )}
            </div>

            <div className="form-group">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="form-label mb-0">
                  Password
                </label>
                <Link to="/forgot-password" className="text-sm text-primary hover:text-primary-light">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`input-field pl-10 ${errors.password ? 'input-error' : ''}`}
                  placeholder="Enter your password"
                  aria-invalid={errors.password ? 'true' : 'false'}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
              </div>
              {errors.password && touched.password && (
                <div id="password-error" className="error-message flex items-center mt-1">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.password}
                </div>
              )}
            </div>

            {formError && (
              <div className="bg-red-500 bg-opacity-20 text-red-400 p-3 rounded-md flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  Sign In
                  <ArrowRight className="h-4 w-4 ml-2" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-300">
              Don't have an account?{' '}
              <Link to="/signup" className="text-accent hover:text-accent-light font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Demo credentials: any email/password combination</p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
