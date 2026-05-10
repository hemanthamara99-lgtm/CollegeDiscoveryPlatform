export interface College {
  id: string;
  name: string;
  location: string;
  state: string;
  fees: {
    tuition: number;
    total: number;
  };
  rating: number;
  courses: string[];
  placement: {
    percentage: number;
    averagePackage: number;
  };
  description: string;
  website: string;
  type: 'government' | 'private';
  established: number;
  accreditation: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  savedColleges: string[];
  savedComparisons: string[];
}

export interface Question {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: Date;
  answers: Answer[];
}

export interface Answer {
  id: string;
  userId: string;
  questionId: string;
  content: string;
  createdAt: Date;
  likes: number;
}

export interface Comparison {
  id: string;
  userId: string;
  collegeIds: string[];
  createdAt: Date;
  name: string;
}

export interface PredictorInput {
  exam: 'JEE' | 'NEET' | 'CET' | 'COMEDK';
  rank: number;
  category: 'General' | 'OBC' | 'SC' | 'ST';
  state?: string;
}
