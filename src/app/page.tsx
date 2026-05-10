'use client'

import { useState, useEffect } from 'react'
import CollegeCard from '@/components/CollegeCard'
import SearchFilters from '@/components/SearchFilters'
import Pagination from '@/components/Pagination'
import { College } from '@/types'
import { getAllColleges } from '@/lib/database-fallback'

export default function Home() {
  const [colleges, setColleges] = useState<College[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    fees: '',
    course: ''
  })

  const fetchColleges = async (page = 1, filterData = filters) => {
    setLoading(true)
    try {
      const result = await getAllColleges({
        ...filterData,
        page,
        limit: 10
      })
      setColleges(result.colleges)
      setTotalPages(result.totalPages)
      setTotal(result.total)
      setCurrentPage(result.currentPage)
    } catch (error) {
      console.error('Error fetching colleges:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchColleges()
  }, [filters.search, filters.location, filters.fees, filters.course, currentPage])

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters)
    setCurrentPage(1)
    fetchColleges(1, newFilters)
  }

  const handlePageChange = (page: number) => {
    fetchColleges(page, filters)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">College Platform</h1>
            </div>
            <nav className="flex space-x-8">
              <a href="/" className="text-gray-900 hover:text-primary-600 font-medium">
                Colleges
              </a>
              <a href="/compare" className="text-gray-600 hover:text-primary-600 font-medium">
                Compare
              </a>
              <a href="/predictor" className="text-gray-600 hover:text-primary-600 font-medium">
                Predictor
              </a>
              <a href="/qa" className="text-gray-600 hover:text-primary-600 font-medium">
                Q&A
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <SearchFilters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {colleges.length} of {total} colleges
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        )}

        {/* College Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {colleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && colleges.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No colleges found matching your criteria.</p>
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </main>
    </div>
  )
}
