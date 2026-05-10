import { College } from '@/types'

export const mockColleges: College[] = [
  {
    id: '1',
    name: 'Indian Institute of Technology Bombay',
    location: 'Mumbai, Maharashtra',
    state: 'Maharashtra',
    fees: {
      tuition: 250000,
      total: 300000
    },
    rating: 4.8,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering'],
    placement: {
      percentage: 95,
      averagePackage: 2500000
    },
    description: 'Premier engineering institute known for excellence in technical education and research.',
    website: 'https://www.iitb.ac.in',
    type: 'government',
    established: 1958,
    accreditation: 'AICTE'
  },
  {
    id: '2',
    name: 'Indian Institute of Technology Delhi',
    location: 'New Delhi, Delhi',
    state: 'Delhi',
    fees: {
      tuition: 250000,
      total: 300000
    },
    rating: 4.7,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Chemical Engineering'],
    placement: {
      percentage: 93,
      averagePackage: 2400000
    },
    description: 'Leading engineering institution offering world-class education and research opportunities.',
    website: 'https://www.iitd.ac.in',
    type: 'government',
    established: 1961,
    accreditation: 'AICTE'
  },
  {
    id: '3',
    name: 'Birla Institute of Technology and Science Pilani',
    location: 'Pilani, Rajasthan',
    state: 'Rajasthan',
    fees: {
      tuition: 400000,
      total: 450000
    },
    rating: 4.5,
    courses: ['Computer Science', 'Electronics Engineering', 'Mechanical Engineering', 'Pharmacy'],
    placement: {
      percentage: 88,
      averagePackage: 1800000
    },
    description: 'Deemed university known for quality education in science, engineering, and pharmacy.',
    website: 'https://www.bits-pilani.ac.in',
    type: 'private',
    established: 1964,
    accreditation: 'AICTE'
  },
  {
    id: '4',
    name: 'National Institute of Technology Karnataka',
    location: 'Surathkal, Karnataka',
    state: 'Karnataka',
    fees: {
      tuition: 200000,
      total: 250000
    },
    rating: 4.3,
    courses: ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Chemical Engineering'],
    placement: {
      percentage: 85,
      averagePackage: 1500000
    },
    description: 'Premier NIT known for excellent placement records and industry connections.',
    website: 'https://www.nitk.ac.in',
    type: 'government',
    established: 1960,
    accreditation: 'AICTE'
  },
  {
    id: '5',
    name: 'Vellore Institute of Technology',
    location: 'Vellore, Tamil Nadu',
    state: 'Tamil Nadu',
    fees: {
      tuition: 800000,
      total: 900000
    },
    rating: 4.2,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electronics Engineering', 'Biotechnology'],
    placement: {
      percentage: 82,
      averagePackage: 1200000
    },
    description: 'Private deemed university with modern infrastructure and diverse programs.',
    website: 'https://www.vit.ac.in',
    type: 'private',
    established: 1984,
    accreditation: 'AICTE'
  },
  {
    id: '6',
    name: 'Indian Institute of Technology Madras',
    location: 'Chennai, Tamil Nadu',
    state: 'Tamil Nadu',
    fees: {
      tuition: 250000,
      total: 300000
    },
    rating: 4.6,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Aerospace Engineering'],
    placement: {
      percentage: 92,
      averagePackage: 2200000
    },
    description: 'Top engineering institute with strong research focus and industry partnerships.',
    website: 'https://www.iitm.ac.in',
    type: 'government',
    established: 1959,
    accreditation: 'AICTE'
  },
  {
    id: '7',
    name: 'Manipal Institute of Technology',
    location: 'Manipal, Karnataka',
    state: 'Karnataka',
    fees: {
      tuition: 600000,
      total: 700000
    },
    rating: 4.0,
    courses: ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Information Technology'],
    placement: {
      percentage: 78,
      averagePackage: 1000000
    },
    description: 'Private engineering college with good infrastructure and placement opportunities.',
    website: 'https://www.manipal.edu',
    type: 'private',
    established: 1957,
    accreditation: 'AICTE'
  },
  {
    id: '8',
    name: 'Indian Institute of Technology Kharagpur',
    location: 'Kharagpur, West Bengal',
    state: 'West Bengal',
    fees: {
      tuition: 250000,
      total: 300000
    },
    rating: 4.5,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Metallurgical Engineering'],
    placement: {
      percentage: 90,
      averagePackage: 2000000
    },
    description: 'First IIT established in India with diverse engineering programs and strong alumni network.',
    website: 'https://www.iitkgp.ac.in',
    type: 'government',
    established: 1951,
    accreditation: 'AICTE'
  },
  {
    id: '9',
    name: 'SRM Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu',
    state: 'Tamil Nadu',
    fees: {
      tuition: 700000,
      total: 800000
    },
    rating: 3.9,
    courses: ['Computer Science', 'Mechanical Engineering', 'Biotechnology', 'Architecture'],
    placement: {
      percentage: 75,
      averagePackage: 900000
    },
    description: 'Private deemed university with multiple campuses and diverse academic programs.',
    website: 'https://www.srmist.edu.in',
    type: 'private',
    established: 1985,
    accreditation: 'AICTE'
  },
  {
    id: '10',
    name: 'Indian Institute of Technology Kanpur',
    location: 'Kanpur, Uttar Pradesh',
    state: 'Uttar Pradesh',
    fees: {
      tuition: 250000,
      total: 300000
    },
    rating: 4.6,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Aerospace Engineering'],
    placement: {
      percentage: 91,
      averagePackage: 2100000
    },
    description: 'Premier IIT known for strong research programs and excellent faculty.',
    website: 'https://www.iitk.ac.in',
    type: 'government',
    established: 1959,
    accreditation: 'AICTE'
  },
  {
    id: '11',
    name: 'Anna University',
    location: 'Chennai, Tamil Nadu',
    state: 'Tamil Nadu',
    fees: {
      tuition: 150000,
      total: 200000
    },
    rating: 4.1,
    courses: ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering'],
    placement: {
      percentage: 80,
      averagePackage: 800000
    },
    description: 'Public state university with strong engineering programs and affordable fees.',
    website: 'https://www.annauniv.edu',
    type: 'government',
    established: 1978,
    accreditation: 'AICTE'
  },
  {
    id: '12',
    name: 'Delhi Technological University',
    location: 'New Delhi, Delhi',
    state: 'Delhi',
    fees: {
      tuition: 180000,
      total: 220000
    },
    rating: 4.0,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering'],
    placement: {
      percentage: 82,
      averagePackage: 1100000
    },
    description: 'Formerly DCE, now a state university with strong industry connections.',
    website: 'https://www.dtu.ac.in',
    type: 'government',
    established: 1941,
    accreditation: 'AICTE'
  }
]

export const mockQuestions = [
  {
    id: '1',
    userId: 'user1',
    title: 'Which college is better for Computer Science?',
    content: 'I have admission offers from IIT Bombay and BITS Pilani for Computer Science. Which one should I choose?',
    createdAt: new Date('2024-01-15'),
    answers: [
      {
        id: 'ans1',
        userId: 'user2',
        questionId: '1',
        content: 'IIT Bombay has better brand value and placement opportunities. Go for IITB!',
        likes: 15,
        createdAt: new Date('2024-01-16')
      },
      {
        id: 'ans2',
        userId: 'user3',
        questionId: '1',
        content: 'BITS Pilani has more flexible curriculum and better campus life. Consider that too.',
        likes: 8,
        createdAt: new Date('2024-01-17')
      }
    ]
  },
  {
    id: '2',
    userId: 'user4',
    title: 'How to prepare for JEE Advanced?',
    content: 'I am in class 11 and want to crack JEE Advanced. What is the best preparation strategy?',
    createdAt: new Date('2024-01-10'),
    answers: [
      {
        id: 'ans3',
        userId: 'user5',
        questionId: '2',
        content: 'Focus on NCERT first, then solve previous year papers. Consistency is key!',
        likes: 12,
        createdAt: new Date('2024-01-11')
      }
    ]
  }
]
