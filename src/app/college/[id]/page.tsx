'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { College } from '@/types'
import { getCollegeById } from '@/lib/database-fallback'

export default function CollegeDetailPage() {
  const params = useParams()
  const [college, setCollege] = useState<College | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'placements' | 'reviews'>('overview')

  useEffect(() => {
    const fetchCollege = async () => {
      if (params.id) {
        try {
          const collegeData = await getCollegeById(params.id as string)
          setCollege(collegeData)
        } catch (error) {
          console.error('Error fetching college:', error)
        } finally {
          setLoading(false)
        }
      }
    }

    fetchCollege()
  }, [params.id])

  const formatFees = (fees: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(fees)
  }

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-yellow-400">★</span>
      )
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-yellow-400">☆</span>
      )
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-gray-300">★</span>
      )
    }

    return stars
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!college) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">College Not Found</h1>
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            Back to Colleges
          </Link>
        </div>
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
              <h1 className="text-xl font-semibold text-gray-900">College Details</h1>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-primary-600 font-medium">
                Colleges
              </Link>
              <Link href="/compare" className="text-gray-600 hover:text-primary-600 font-medium">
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

      {/* College Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{college.name}</h1>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  college.type === 'government' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {college.type}
                </span>
              </div>
              
              <div className="flex items-center text-gray-600 mb-4">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {college.location}
              </div>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {renderStars(college.rating)}
                  </div>
                  <span className="text-lg font-semibold text-gray-900">
                    {college.rating.toFixed(1)}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  Established {college.established}
                </div>
                <div className="text-sm text-gray-600">
                  {college.accreditation} Accredited
                </div>
              </div>

              <p className="text-gray-700 max-w-3xl">
                {college.description}
              </p>
            </div>

            <div className="ml-8">
              <button className="px-6 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium mb-3 w-48">
                Save College
              </button>
              <a 
                href={college.website}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-48 text-center px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors font-medium"
              >
                Visit Website
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{formatFees(college.fees.total)}</div>
              <div className="text-sm text-gray-600">Total Fees</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{college.placement.percentage}%</div>
              <div className="text-sm text-gray-600">Placement Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{formatFees(college.placement.averagePackage)}</div>
              <div className="text-sm text-gray-600">Average Package</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{college.courses.length}</div>
              <div className="text-sm text-gray-600">Courses Offered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'courses', label: 'Courses' },
              { id: 'placements', label: 'Placements' },
              { id: 'reviews', label: 'Reviews' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">About {college.name}</h2>
                <p className="text-gray-700 leading-relaxed">
                  {college.description}
                </p>
                
                <div className="mt-6 pt-6 border-t">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Key Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-gray-500">Type</span>
                      <p className="font-medium capitalize">{college.type}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Established</span>
                      <p className="font-medium">{college.established}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Accreditation</span>
                      <p className="font-medium">{college.accreditation}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Location</span>
                      <p className="font-medium">{college.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Fee Structure</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tuition Fees</span>
                    <span className="font-medium">{formatFees(college.fees.tuition)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Other Fees</span>
                    <span className="font-medium">{formatFees(college.fees.total - college.fees.tuition)}</span>
                  </div>
                  <div className="pt-3 border-t">
                    <div className="flex justify-between">
                      <span className="font-semibold">Total Fees</span>
                      <span className="font-bold text-lg">{formatFees(college.fees.total)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Courses Offered</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {college.courses.map((course, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                  <h3 className="font-medium text-gray-900">{course}</h3>
                  <p className="text-sm text-gray-600 mt-1">4 Year Program</p>
                  <div className="mt-3">
                    <span className="text-sm font-medium text-primary-600">{formatFees(college.fees.tuition)}/year</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'placements' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Placement Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{college.placement.percentage}%</div>
                <div className="text-sm text-gray-600 mt-2">Placement Rate</div>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{formatFees(college.placement.averagePackage)}</div>
                <div className="text-sm text-gray-600 mt-2">Average Package</div>
              </div>
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">{formatFees(college.placement.averagePackage * 2)}</div>
                <div className="text-sm text-gray-600 mt-2">Highest Package</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Top Recruiters</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro', 'HCL', 'IBM', 'Oracle', 'Cisco', 'Intel', 'Adobe'].map((company) => (
                  <div key={company} className="border border-gray-200 rounded-lg p-3 text-center">
                    <div className="text-sm font-medium text-gray-900">{company}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Student Reviews</h2>
            
            {/* Mock Reviews */}
            <div className="space-y-6">
              {[
                {
                  name: 'Rahul Sharma',
                  rating: 4.5,
                  course: 'Computer Science',
                  year: '2023',
                  review: 'Excellent faculty and great infrastructure. The placement cell is very supportive and helps students prepare for interviews.'
                },
                {
                  name: 'Priya Patel',
                  rating: 4.0,
                  course: 'Mechanical Engineering',
                  year: '2022',
                  review: 'Good academic environment with experienced professors. The campus life is vibrant with lots of extracurricular activities.'
                },
                {
                  name: 'Amit Kumar',
                  rating: 3.5,
                  course: 'Electrical Engineering',
                  year: '2023',
                  review: 'Decent college with good facilities. Could improve on industry exposure and practical learning opportunities.'
                }
              ].map((review, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-medium text-gray-900">{review.name}</div>
                      <div className="text-sm text-gray-600">{review.course} • {review.year}</div>
                    </div>
                    <div className="flex items-center">
                      {renderStars(review.rating)}
                      <span className="ml-2 text-sm text-gray-600">{review.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  <p className="text-gray-700">{review.review}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
