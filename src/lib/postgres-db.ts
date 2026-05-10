import { PrismaClient } from '@prisma/client'
import { College, User, Question, Answer, Comparison } from '@/types'

const prisma = new PrismaClient()

// College Operations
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

  const where: any = {}

  if (params?.search) {
    where.OR = [
      { name: { contains: params.search, mode: 'insensitive' } },
      { location: { contains: params.search, mode: 'insensitive' } }
    ]
  }

  if (params?.location && params.location !== 'all') {
    where.state = { contains: params.location, mode: 'insensitive' }
  }

  if (params?.feesRange && params.feesRange !== 'all') {
    const [min, max] = params.feesRange.split('-').map(Number)
    where.totalFees = { gte: min, lte: max }
  }

  if (params?.course && params.course !== 'all') {
    where.courses = { contains: params.course, mode: 'insensitive' }
  }

  const [colleges, total] = await Promise.all([
    prisma.college.findMany({
      where,
      skip,
      take: limit,
      orderBy: { rating: 'desc' }
    }),
    prisma.college.count({ where })
  ])

  const formattedColleges = colleges.map(college => ({
    id: college.id,
    name: college.name,
    location: college.location,
    state: college.state,
    fees: {
      tuition: college.tuitionFees,
      total: college.totalFees
    },
    rating: college.rating,
    courses: JSON.parse(college.courses),
    placement: {
      percentage: college.placementPct,
      averagePackage: college.avgPackage
    },
    description: college.description,
    website: college.website,
    type: college.type as 'government' | 'private',
    established: college.established,
    accreditation: college.accreditation
  }))

  return {
    colleges: formattedColleges,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page
  }
}

export async function getCollegeById(id: string): Promise<College | null> {
  const college = await prisma.college.findUnique({
    where: { id }
  })

  if (!college) return null

  return {
    id: college.id,
    name: college.name,
    location: college.location,
    state: college.state,
    fees: {
      tuition: college.tuitionFees,
      total: college.totalFees
    },
    rating: college.rating,
    courses: JSON.parse(college.courses),
    placement: {
      percentage: college.placementPct,
      averagePackage: college.avgPackage
    },
    description: college.description,
    website: college.website,
    type: college.type as 'government' | 'private',
    established: college.established,
    accreditation: college.accreditation
  }
}

export async function getCollegesByIds(ids: string[]): Promise<College[]> {
  const colleges = await prisma.college.findMany({
    where: { id: { in: ids } }
  })

  return colleges.map(college => ({
    id: college.id,
    name: college.name,
    location: college.location,
    state: college.state,
    fees: {
      tuition: college.tuitionFees,
      total: college.totalFees
    },
    rating: college.rating,
    courses: JSON.parse(college.courses),
    placement: {
      percentage: college.placementPct,
      averagePackage: college.avgPackage
    },
    description: college.description,
    website: college.website,
    type: college.type as 'government' | 'private',
    established: college.established,
    accreditation: college.accreditation
  }))
}

// User Operations
export async function createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) {
  return prisma.user.create({
    data: userData
  })
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email }
  })
}

// Question & Answer Operations
export async function getQuestions(page: number = 1, limit: number = 10) {
  const skip = (page - 1) * limit

  const [questions, total] = await Promise.all([
    prisma.question.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        answers: {
          orderBy: { createdAt: 'desc' }
        }
      }
    }),
    prisma.question.count()
  ])

  const formattedQuestions = questions.map(q => ({
    id: q.id,
    userId: q.userId,
    title: q.title,
    content: q.content,
    answers: q.answers.map(a => ({
      id: a.id,
      userId: a.userId,
      questionId: a.questionId,
      content: a.content,
      likes: a.likes
    })),
    createdAt: q.createdAt
  }))

  return {
    questions: formattedQuestions,
    totalPages: Math.ceil(total / limit),
    currentPage: page
  }
}

export async function createQuestion(questionData: {
  userId: string
  title: string
  content: string
}) {
  return prisma.question.create({
    data: questionData
  })
}

export async function createAnswer(answerData: {
  userId: string
  questionId: string
  content: string
}) {
  return prisma.answer.create({
    data: answerData
  })
}

// Predictor Function
export async function predictColleges(exam: string, rank: number, category: string) {
  const { colleges } = await getAllColleges({ limit: 100 })
  
  // Simple prediction logic based on rank and college rating
  let predictedColleges = colleges.filter(college => {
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

  // Sort by rating and return top 10
  return predictedColleges
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10)
}

export default prisma
