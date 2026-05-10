'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { College } from '@/types'
import { getAllColleges, getCollegesByIds } from '@/lib/database-fallback'

export default function ComparePage() {
  const [allColleges, setAllColleges] = useState<College[]>([])
  const [selectedColleges, setSelectedColleges] = useState<College[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const result = await getAllColleges({ limit: 100 })
        setAllColleges(result.colleges)
      } catch (error) {
        console.error('Error fetching colleges:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchColleges()
  }, [])

  const formatFees = (fees: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(fees)
  }

  const addCollegeToComparison = (college: College) => {
    if (selectedColleges.length < 3 && !selectedColleges.find(c => c.id === college.id)) {
      setSelectedColleges([...selectedColleges, college])
      setSearchTerm('')
      setShowDropdown(false)
    }
  }

  const removeCollegeFromComparison = (collegeId: string) => {
    setSelectedColleges(selectedColleges.filter(c => c.id !== collegeId))
  }

  const filteredColleges = allColleges.filter(college =>
    college.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !selectedColleges.find(c => c.id === college.id)
  )

  const getComparisonValue = (value: number, isBetter: 'higher' | 'lower' = 'higher') => {
    if (selectedColleges.length < 2) return { value, isBest: false }
    
    const values = selectedColleges.map(c => {
      if (typeof value === 'number') return value
      return 0
    })
    
    const maxValue = Math.max(...values)
    const minValue = Math.min(...values)
    
    return {
      value,
      isBest: isBetter === 'higher' ? value === maxValue : value === minValue
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-gray-600 hover:text-gray-900 mr-4">
                ← Back
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">Compare Colleges</h1>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-primary-600 font-medium">
                Colleges
              </Link>
              <Link href="/compare" className="text-primary-600 font-medium">
                Compare
              </Link>
              <Link href="/predictor" className="text-gray-600 hover:text-primary-600 font-medium">
                Predictor
              </Link>
              <Link href="/qa" className="text-gray-600 hover:text-primary-600 font-medium">
                Q&A
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* College Selection */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Select Colleges to Compare ({selectedColleges.length}/3)
          </h2>
          
          <div className="relative">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setShowDropdown(true)}
                placeholder="Search and add colleges..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                disabled={selectedColleges.length >= 3}
              />
              <button
                onClick={() => setSelectedColleges([])}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md"
              >
                Clear All
              </button>
            </div>

            {/* Dropdown */}
            {showDropdown && searchTerm && selectedColleges.length < 3 && (
              <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {filteredColleges.length === 0 ? (
                  <div className="p-3 text-gray-500">No colleges found</div>
                ) : (
                  filteredColleges.map((college) => (
                    <div
                      key={college.id}
                      onClick={() => addCollegeToComparison(college)}
                      className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-gray-900">{college.name}</div>
                      <div className="text-sm text-gray-600">{college.location}</div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Selected Colleges */}
          {selectedColleges.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedColleges.map((college) => (
                <div
                  key={college.id}
                  className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                >
                  {college.name}
                  <button
                    onClick={() => removeCollegeFromComparison(college.id)}
                    className="ml-2 text-primary-600 hover:text-primary-800"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Comparison Table */}
        {selectedColleges.length >= 2 && (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-48">
                      Feature
                    </th>
                    {selectedColleges.map((college) => (
                      <th key={college.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div>
                          <div className="font-semibold text-gray-900">{college.name}</div>
                          <div className="text-xs text-gray-500">{college.location}</div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Rating */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Rating
                    </td>
                    {selectedColleges.map((college) => {
                      const comparison = getComparisonValue(college.rating)
                      return (
                        <td key={college.id} className={`px-6 py-4 whitespace-nowrap text-sm ${comparison.isBest ? 'bg-green-50 font-semibold text-green-900' : 'text-gray-900'}`}>
                          <div className="flex items-center">
                            <span>{college.rating.toFixed(1)}</span>
                            {comparison.isBest && (
                              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Best</span>
                            )}
                          </div>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Fees */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Total Fees
                    </td>
                    {selectedColleges.map((college) => {
                      const comparison = getComparisonValue(college.fees.total, 'lower')
                      return (
                        <td key={college.id} className={`px-6 py-4 whitespace-nowrap text-sm ${comparison.isBest ? 'bg-green-50 font-semibold text-green-900' : 'text-gray-900'}`}>
                          <div className="flex items-center">
                            <span>{formatFees(college.fees.total)}</span>
                            {comparison.isBest && (
                              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Lowest</span>
                            )}
                          </div>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Placement Percentage */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Placement Rate
                    </td>
                    {selectedColleges.map((college) => {
                      const comparison = getComparisonValue(college.placement.percentage)
                      return (
                        <td key={college.id} className={`px-6 py-4 whitespace-nowrap text-sm ${comparison.isBest ? 'bg-green-50 font-semibold text-green-900' : 'text-gray-900'}`}>
                          <div className="flex items-center">
                            <span>{college.placement.percentage}%</span>
                            {comparison.isBest && (
                              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Best</span>
                            )}
                          </div>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Average Package */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Average Package
                    </td>
                    {selectedColleges.map((college) => {
                      const comparison = getComparisonValue(college.placement.averagePackage)
                      return (
                        <td key={college.id} className={`px-6 py-4 whitespace-nowrap text-sm ${comparison.isBest ? 'bg-green-50 font-semibold text-green-900' : 'text-gray-900'}`}>
                          <div className="flex items-center">
                            <span>{formatFees(college.placement.averagePackage)}</span>
                            {comparison.isBest && (
                              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Highest</span>
                            )}
                          </div>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Type */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Type
                    </td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          college.type === 'government' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {college.type}
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Established */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Established
                    </td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {college.established}
                      </td>
                    ))}
                  </tr>

                  {/* Location */}
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Location
                    </td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {college.location}
                      </td>
                    ))}
                  </tr>

                  {/* Courses */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      Courses
                    </td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="px-6 py-4 text-sm text-gray-900">
                        <div className="space-y-1">
                          {college.courses.slice(0, 4).map((course, index) => (
                            <div key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded inline-block mr-1 mb-1">
                              {course}
                            </div>
                          ))}
                          {college.courses.length > 4 && (
                            <div className="text-xs text-gray-500">
                              +{college.courses.length - 4} more
                            </div>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Action Buttons */}
            <div className="px-6 py-4 bg-gray-50 border-t">
              <div className="flex justify-between">
                <button className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
                  Save Comparison
                </button>
                <div className="text-sm text-gray-600">
                  {selectedColleges.length === 2 && 'Comparing 2 colleges'}
                  {selectedColleges.length === 3 && 'Comparing 3 colleges'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {selectedColleges.length < 2 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Select at least 2 colleges to compare
            </h3>
            <p className="text-gray-600">
              Search and add colleges above to see detailed comparison
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
