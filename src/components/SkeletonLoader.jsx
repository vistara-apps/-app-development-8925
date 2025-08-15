import React from 'react'

const SkeletonLoader = ({ type = 'text', count = 1, className = '' }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'text':
        return <div className={`skeleton h-4 w-full ${className}`}></div>
      case 'title':
        return <div className={`skeleton h-6 w-3/4 ${className}`}></div>
      case 'avatar':
        return <div className={`skeleton h-10 w-10 rounded-full ${className}`}></div>
      case 'button':
        return <div className={`skeleton h-10 w-24 rounded-lg ${className}`}></div>
      case 'card':
        return (
          <div className={`skeleton-card ${className}`}>
            <div className="skeleton h-6 w-3/4 mb-4"></div>
            <div className="skeleton h-4 w-full mb-2"></div>
            <div className="skeleton h-4 w-full mb-2"></div>
            <div className="skeleton h-4 w-2/3"></div>
          </div>
        )
      case 'stat':
        return (
          <div className={`skeleton-stat ${className}`}>
            <div className="skeleton h-4 w-1/3 mb-2"></div>
            <div className="skeleton h-8 w-1/2 mb-2"></div>
            <div className="skeleton h-3 w-1/4"></div>
          </div>
        )
      case 'image':
        return <div className={`skeleton h-48 w-full rounded-md ${className}`}></div>
      default:
        return <div className={`skeleton h-4 w-full ${className}`}></div>
    }
  }

  return (
    <>
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <div key={index} className="mb-2">
            {renderSkeleton()}
          </div>
        ))}
    </>
  )
}

export default SkeletonLoader

