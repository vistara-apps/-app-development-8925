import React, { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react'

// Register all Chart.js components
Chart.register(...registerables)

const DataChart = ({ 
  type = 'line', 
  data, 
  options = {}, 
  height = 300,
  title,
  subtitle,
  value,
  change,
  changeType = 'neutral',
  loading = false,
  className = ''
}) => {
  const chartRef = useRef(null)
  const canvasRef = useRef(null)
  
  useEffect(() => {
    if (loading || !data || !canvasRef.current) return
    
    // Destroy previous chart instance if it exists
    if (chartRef.current) {
      chartRef.current.destroy()
    }
    
    // Set default options based on chart type
    const defaultOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: type !== 'line' && type !== 'bar',
          position: 'bottom',
          labels: {
            color: 'rgba(255, 255, 255, 0.7)',
            font: {
              size: 12
            },
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          backgroundColor: 'rgba(17, 24, 39, 0.9)',
          titleColor: 'rgba(255, 255, 255, 0.9)',
          bodyColor: 'rgba(255, 255, 255, 0.7)',
          borderColor: 'rgba(75, 85, 99, 0.3)',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
          titleFont: {
            size: 14,
            weight: 'bold'
          },
          bodyFont: {
            size: 13
          },
          displayColors: true,
          boxPadding: 6
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(75, 85, 99, 0.1)',
            drawBorder: false
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.5)',
            font: {
              size: 11
            },
            maxRotation: 0
          }
        },
        y: {
          grid: {
            color: 'rgba(75, 85, 99, 0.1)',
            drawBorder: false
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.5)',
            font: {
              size: 11
            },
            padding: 8
          },
          beginAtZero: true
        }
      }
    }
    
    // Create new chart instance
    const ctx = canvasRef.current.getContext('2d')
    chartRef.current = new Chart(ctx, {
      type,
      data,
      options: { ...defaultOptions, ...options }
    })
    
    // Cleanup on unmount
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
    }
  }, [data, type, options, loading])
  
  const getChangeIcon = () => {
    if (changeType === 'positive') {
      return <ArrowUpRight className="h-4 w-4 text-accent" />
    } else if (changeType === 'negative') {
      return <ArrowDownRight className="h-4 w-4 text-red-400" />
    } else {
      return <TrendingUp className="h-4 w-4 text-gray-400" />
    }
  }
  
  const getChangeTextColor = () => {
    if (changeType === 'positive') {
      return 'text-accent'
    } else if (changeType === 'negative') {
      return 'text-red-400'
    } else {
      return 'text-gray-400'
    }
  }
  
  return (
    <div className={`card ${className}`}>
      {(title || value) && (
        <div className="mb-4">
          {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
          
          {value && (
            <div className="mt-2 flex items-center justify-between">
              <div className="text-2xl font-bold text-white">{value}</div>
              {change && (
                <div className={`flex items-center ${getChangeTextColor()}`}>
                  {getChangeIcon()}
                  <span className="ml-1 text-sm">{change}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
      
      {loading ? (
        <div className="flex items-center justify-center" style={{ height: `${height}px` }}>
          <div className="animate-pulse flex flex-col items-center">
            <div className="h-8 w-8 bg-gray-700 rounded-full mb-2"></div>
            <div className="h-4 w-24 bg-gray-700 rounded"></div>
          </div>
        </div>
      ) : (
        <div style={{ height: `${height}px` }}>
          <canvas ref={canvasRef}></canvas>
        </div>
      )}
    </div>
  )
}

export default DataChart

