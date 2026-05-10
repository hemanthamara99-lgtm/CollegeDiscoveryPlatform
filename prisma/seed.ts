const { PrismaClient } = require('@prisma/client')
import { mockColleges } from '../src/lib/mockData'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Clear existing data
  await prisma.answer.deleteMany()
  await prisma.question.deleteMany()
  await prisma.comparisonCollege.deleteMany()
  await prisma.comparison.deleteMany()
  await prisma.savedCollege.deleteMany()
  await prisma.user.deleteMany()
  await prisma.college.deleteMany()

  // Seed colleges
  for (const college of mockColleges) {
    await prisma.college.create({
      data: {
        id: college.id,
        name: college.name,
        location: college.location,
        state: college.state,
        tuitionFees: college.fees.tuition,
        totalFees: college.fees.total,
        rating: college.rating,
        courses: JSON.stringify(college.courses),
        placementPct: college.placement.percentage,
        avgPackage: college.placement.averagePackage,
        description: college.description,
        website: college.website,
        type: college.type,
        established: college.established,
        accreditation: college.accreditation,
      },
    })
  }

  // Create a demo user
  await prisma.user.create({
    data: {
      id: 'user1',
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'demo123', // In production, this would be hashed
    },
  })

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
