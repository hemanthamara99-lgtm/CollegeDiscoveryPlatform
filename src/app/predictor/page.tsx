'use client'

import { useState } from 'react'
import Link from 'next/link'
import { College } from '@/types'
import { predictColleges } from '@/lib/database-fallback'

export default function PredictorPage() {
  const [exam, setExam] = useState<'JEE' | 'NEET' | 'CET' | 'COMEDK'>('JEE')
  const [rank, setRank] = useState('')
  const [category, setCategory] = useState<'General' | 'OBC' | 'SC' | 'ST'>('General')
  const [state, setState] = useState('')
  const [predictions, setPredictions] = useState<College[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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

  const handlePredict = async () => {
    setError('')
    
    if (!rank || parseInt(rank) <= 0) {
      setError('Please enter a valid rank')
      return
    }

    setLoading(true)
    try {
      const rankNumber = parseInt(rank)
      const result = await predictColleges(exam, rankNumber, category)
      setPredictions(result)
    } catch (error) {
      setError('Failed to get predictions. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const exams = [
    { value: 'JEE', label: 'JEE Advanced', description: 'For IITs and NITs' },
    { value: 'NEET', label: 'NEET UG', description: 'For Medical Colleges' },
    { value: 'CET', label: 'State CET', description: 'For State Engineering Colleges' },
    { value: 'COMEDK', label: 'COMEDK', description: 'For Karnataka Private Colleges' }
  ]

  const categories = ['General', 'OBC', 'SC', 'ST']
  const states = [
    'All India',
    'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Rajasthan',
    'West Bengal', 'Uttar Pradesh', 'Madhya Pradesh', 'Gujarat'
  ]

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
              <h1 className="text-xl font-semibold text-gray-900">College Predictor</h1>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-primary-600 font-medium">
                Colleges
              </Link>
              <Link href="/compare" className="text-gray-600 hover:text-primary-600 font-medium">
                Compare
              </Link>
              <Link href="/predictor" className="text-primary-600 font-medium">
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
        {/* Predictor Form */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Enter Your Exam Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Exam Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Exam
              </label>
              <div className="space-y-2">
                {exams.map((examOption) => (
                  <label key={examOption.value} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="exam"
                      value={examOption.value}
                      checked={exam === examOption.value}
                      onChange={(e) => setExam(e.target.value as any)}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{examOption.label}</div>
                      <div className="text-sm text-gray-500">{examOption.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Input Fields */}
            <div className="space-y-4">
              {/* Rank Input */}
              <div>
                <label htmlFor="rank" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Rank
                </label>
                <input
                  type="number"
                  id="rank"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  placeholder="Enter your rank"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              {/* Category Selection */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* State Selection */}
              <div>
                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                  State (Optional)
                </label>
                <select
                  id="state"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  {states.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              {/* Predict Button */}
              <button
                onClick={handlePredict}
                disabled={loading || !rank}
                className="w-full px-4 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {loading ? 'Predicting...' : 'Predict Colleges'}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Results */}
        {predictions.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Predicted Colleges ({predictions.length})
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {predictions.map((college, index) => (
                <div key={college.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg font-bold text-primary-600">#{index + 1}</span>
                        <h3 className="text-lg font-semibold text-gray-900">{college.name}</h3>
                      </div>
                      <p className="text-sm text-gray-600 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {college.location}
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      college.type === 'government' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {college.type}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Rating</span>
                      <div className="flex items-center">
                        <div className="flex mr-1">
                          {renderStars(college.rating)}
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {college.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Total Fees</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatFees(college.fees.total)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Placement</span>
                      <span className="text-sm font-medium text-green-600">
                        {college.placement.percentage}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Avg Package</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatFees(college.placement.averagePackage)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-1 mb-4">
                      {college.courses.slice(0, 2).map((course, courseIndex) => (
                        <span 
                          key={courseIndex}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                        >
                          {course}
                        </span>
                      ))}
                      {college.courses.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                          +{college.courses.length - 2} more
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/college/${college.id}`}
                        className="flex-1 bg-primary-600 text-white text-center py-2 px-4 rounded-md hover:bg-primary-700 transition-colors text-sm font-medium"
                      >
                        View Details
                      </Link>
                      <button className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && predictions.length === 0 && !error && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Enter your exam details to get predictions
            </h3>
            <p className="text-gray-600">
              Fill in the form above to see which colleges you might get based on your rank
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
