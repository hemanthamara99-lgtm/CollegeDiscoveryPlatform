// Fallback database using mock data for builds without real database
import { mockColleges } from './mockData'
import { College, Question, Answer, User } from '@/types'

// Mock data for development/build without database
const mockQuestions: Question[] = [
  {
    id: 'q1',
    userId: 'user1',
    title: 'Which college has best placement records?',
    content: 'I want to know which college has the highest placement percentage and average package.',
    answers: [
      {
        id: 'a1',
        userId: 'user2',
        questionId: 'q1',
        content: 'Based on recent data, IITs have the best placement records with 90%+ placements.',
        likes: 5,
        createdAt: new Date()
      }
    ],
    createdAt: new Date()
  }
]

export async function getAllColleges(params?: {
  page?: number
  limit?: number
  search?: string
  location?: string
  feesRange?: string
  course?: string
}) {
  const page = params?.page || 1
  const limit = params?.limit || 10
  const skip = (page - 1) * limit

  let filteredColleges = [...mockColleges]

  // Apply filters
  if (params?.search) {
    const search = params.search
    filteredColleges = filteredColleges.filter(college =>
      college.name.toLowerCase().includes(search.toLowerCase()) ||
      college.location.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (params?.location && params.location !== 'all') {
    const location = params.location
    filteredColleges = filteredColleges.filter(college =>
      college.state.toLowerCase().includes(location.toLowerCase())
    )
  }

  if (params?.feesRange && params.feesRange !== 'all') {
    const [min, max] = params.feesRange.split('-').map(Number)
    filteredColleges = filteredColleges.filter(college =>
      college.fees.total >= min && college.fees.total <= max
    )
  }

  if (params?.course && params.course !== 'all') {
    const course = params.course
    filteredColleges = filteredColleges.filter(college =>
      college.courses.some(c => 
        c.toLowerCase().includes(course.toLowerCase())
      )
    )
  }

  const total = filteredColleges.length
  const totalPages = Math.ceil(total / limit)

  return {
    colleges: filteredColleges.slice(skip, skip + limit),
    total,
    totalPages,
    currentPage: page
  }
}

export async function getCollegeById(id: string): Promise<College | null> {
  return mockColleges.find(college => college.id === id) || null
}

export async function getCollegesByIds(ids: string[]): Promise<College[]> {
  return mockColleges.filter(college => ids.includes(college.id))
}

export async function getQuestions(page: number = 1, limit: number = 10) {
  const skip = (page - 1) * limit
  const total = mockQuestions.length
  const totalPages = Math.ceil(total / limit)

  return {
    questions: mockQuestions.slice(skip, skip + limit),
    totalPages,
    currentPage: page
  }
}

export async function createQuestion(questionData: {
  userId: string
  title: string
  content: string
}) {
  // Mock implementation - in real app this would save to database
  return { ...questionData, id: 'q' + Date.now() }
}

export async function createAnswer(answerData: {
  userId: string
  questionId: string
  content: string
}) {
  // Mock implementation - in real app this would save to database
  return { ...answerData, id: 'a' + Date.now(), likes: 0 }
}

export async function predictColleges(exam: string, rank: number, category: string) {
  let predictedColleges = mockColleges.filter(college => {
    if (exam === 'JEE') {
      if (rank < 1000) return college.rating >= 4.5
      if (rank < 5000) return college.rating >= 4.0
      if (rank < 10000) return college.rating >= 3.5
      return college.rating >= 3.0
    }
    if (exam === 'NEET') {
      if (rank < 1000) return college.rating >= 4.0
      if (rank < 5000) return college.rating >= 3.5
      return college.rating >= 3.0
    }
    return college.rating >= 3.0
  })

  return predictedColleges
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10)
}

export async function createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) {
  // Mock implementation - in real app this would save to database
  return { ...userData, id: 'user' + Date.now() }
}
