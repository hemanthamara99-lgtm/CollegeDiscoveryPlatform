interface SearchFiltersProps {
  filters: {
    search: string
    location: string
    fees: string
    course: string
  }
  onFilterChange: (filters: {
    search: string
    location: string
    fees: string
    course: string
  }) => void
}

const states = [
  'All States',
  'Maharashtra',
  'Delhi',
  'Karnataka',
  'Tamil Nadu',
  'Rajasthan',
  'West Bengal',
  'Uttar Pradesh',
  'Madhya Pradesh',
  'Gujarat',
  'Andhra Pradesh',
  'Telangana',
  'Kerala',
  'Punjab',
  'Haryana'
]

const feeRanges = [
  'All Fees',
  '0-200000',
  '200000-500000',
  '500000-1000000',
  '1000000-2000000',
  '2000000+'
]

const courses = [
  'All Courses',
  'Computer Science',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Electronics Engineering',
  'Biotechnology',
  'Information Technology',
  'Aerospace Engineering',
  'Pharmacy',
  'Architecture'
]

export default function SearchFilters({ filters, onFilterChange }: SearchFiltersProps) {
  const handleInputChange = (field: keyof typeof filters, value: string) => {
    onFilterChange({
      ...filters,
      [field]: value
    })
  }

  const formatFeeRange = (range: string) => {
    if (range === 'All Fees') return range
    if (range === '2000000+') return 'Above ₹20L'
    
    const [min, max] = range.split('-').map(Number)
    if (max) {
      return `₹${(min / 100000).toFixed(0)}L - ₹${(max / 100000).toFixed(0)}L`
    }
    return range
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search Input */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
            Search College
          </label>
          <div className="relative">
            <input
              type="text"
              id="search"
              value={filters.search}
              onChange={(e) => handleInputChange('search', e.target.value)}
              placeholder="Search by name..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <select
            id="location"
            value={filters.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            {states.map((state) => (
              <option key={state} value={state === 'All States' ? '' : state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* Fees Filter */}
        <div>
          <label htmlFor="fees" className="block text-sm font-medium text-gray-700 mb-2">
            Fees Range
          </label>
          <select
            id="fees"
            value={filters.fees}
            onChange={(e) => handleInputChange('fees', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            {feeRanges.map((range) => (
              <option key={range} value={range === 'All Fees' ? '' : range}>
                {formatFeeRange(range)}
              </option>
            ))}
          </select>
        </div>

        {/* Course Filter */}
        <div>
          <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-2">
            Course
          </label>
          <select
            id="course"
            value={filters.course}
            onChange={(e) => handleInputChange('course', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            {courses.map((course) => (
              <option key={course} value={course === 'All Courses' ? '' : course}>
                {course}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Clear Filters */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => onFilterChange({
            search: '',
            location: '',
            fees: '',
            course: ''
          })}
          className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          Clear all filters
        </button>
      </div>
    </div>
  )
}
