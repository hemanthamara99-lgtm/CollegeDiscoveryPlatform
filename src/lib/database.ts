import { College, Question, Answer, User, Comparison } from '@/types'
import { mockColleges, mockQuestions } from './mockData'

// In-memory database for development
// In production, this would be replaced with actual database calls
let colleges: College[] = [...mockColleges]
let questions: Question[] = [...mockQuestions]
let users: User[] = []
let comparisons: Comparison[] = []

// College operations
export const getAllColleges = async (filters?: {
  search?: string
  location?: string
  fees?: string
  course?: string
  page?: number
  limit?: number
}) => {
  let filteredColleges = [...colleges]

  if (filters?.search) {
    const searchTerm = filters.search.toLowerCase()
    filteredColleges = filteredColleges.filter(college =>
      college.name.toLowerCase().includes(searchTerm) ||
      college.location.toLowerCase().includes(searchTerm)
    )
  }

  if (filters?.location) {
    filteredColleges = filteredColleges.filter(college =>
      college.state === filters.location
    )
  }

  if (filters?.fees) {
    const [min, max] = filters.fees.split('-').map(Number)
    filteredColleges = filteredColleges.filter(college =>
      college.fees.total >= min && college.fees.total <= max
    )
  }

  if (filters?.course) {
    filteredColleges = filteredColleges.filter(college =>
      college.courses.some(course => 
        course.toLowerCase().includes(filters.course!.toLowerCase())
      )
    )
  }

  const page = filters?.page || 1
  const limit = filters?.limit || 10
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit

  return {
    colleges: filteredColleges.slice(startIndex, endIndex),
    total: filteredColleges.length,
    page,
    totalPages: Math.ceil(filteredColleges.length / limit)
  }
}

export const getCollegeById = async (id: string): Promise<College | null> => {
  return colleges.find(college => college.id === id) || null
}

export const getCollegesByIds = async (ids: string[]): Promise<College[]> => {
  return colleges.filter(college => ids.includes(college.id))
}

// User operations
export const createUser = async (userData: Omit<User, 'id' | 'savedColleges' | 'savedComparisons'>): Promise<User> => {
  const user: User = {
    ...userData,
    id: Math.random().toString(36).substr(2, 9),
    savedColleges: [],
    savedComparisons: []
  }
  users.push(user)
  return user
}

export const getUserByEmail = async (email: string): Promise<User | null> => {
  return users.find(user => user.email === email) || null
}

export const getUserById = async (id: string): Promise<User | null> => {
  return users.find(user => user.id === id) || null
}

export const saveCollege = async (userId: string, collegeId: string): Promise<void> => {
  const user = users.find(u => u.id === userId)
  if (user && !user.savedColleges.includes(collegeId)) {
    user.savedColleges.push(collegeId)
  }
}

export const unsaveCollege = async (userId: string, collegeId: string): Promise<void> => {
  const user = users.find(u => u.id === userId)
  if (user) {
    user.savedColleges = user.savedColleges.filter(id => id !== collegeId)
  }
}

// Comparison operations
export const createComparison = async (comparisonData: Omit<Comparison, 'id' | 'createdAt'>): Promise<Comparison> => {
  const comparison: Comparison = {
    ...comparisonData,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date()
  }
  comparisons.push(comparison)
  return comparison
}

export const getComparisonsByUserId = async (userId: string): Promise<Comparison[]> => {
  return comparisons.filter(comp => comp.userId === userId)
}

// Q&A operations
export const getQuestions = async (page = 1, limit = 10) => {
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  
  return {
    questions: questions.slice(startIndex, endIndex),
    total: questions.length,
    page,
    totalPages: Math.ceil(questions.length / limit)
  }
}

export const createQuestion = async (questionData: Omit<Question, 'id' | 'createdAt' | 'answers'>): Promise<Question> => {
  const question: Question = {
    ...questionData,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date(),
    answers: []
  }
  questions.push(question)
  return question
}

export const createAnswer = async (answerData: Omit<Answer, 'id' | 'createdAt' | 'likes'>): Promise<Answer> => {
  const answer: Answer = {
    ...answerData,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date(),
    likes: 0
  }
  
  const question = questions.find(q => q.id === answerData.questionId)
  if (question) {
    question.answers.push(answer)
  }
  
  return answer
}

// Predictor logic
export const predictColleges = async (exam: string, rank: number, category: string = 'General') => {
  // Simple rule-based prediction
  let eligibleColleges = [...colleges]
  
  if (exam === 'JEE') {
    if (rank <= 1000) {
      eligibleColleges = colleges.filter(c => c.rating >= 4.5)
    } else if (rank <= 10000) {
      eligibleColleges = colleges.filter(c => c.rating >= 4.0)
    } else if (rank <= 50000) {
      eligibleColleges = colleges.filter(c => c.rating >= 3.5)
    } else {
      eligibleColleges = colleges.filter(c => c.rating >= 3.0)
    }
  } else if (exam === 'NEET') {
    // Medical colleges logic (simplified)
    eligibleColleges = colleges.filter(c => 
      c.courses.some(course => course.toLowerCase().includes('medical') || course.toLowerCase().includes('pharmacy'))
    )
  } else {
    // State entrance exams
    eligibleColleges = colleges.filter(c => c.type === 'government')
  }
  
  // Category-based adjustments
  if (category !== 'General') {
    eligibleColleges = eligibleColleges.slice(0, Math.ceil(eligibleColleges.length * 1.5))
  }
  
  return eligibleColleges.slice(0, 10)
}
