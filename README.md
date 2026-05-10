# College Platform

A comprehensive college comparison and discovery platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🔍 College Listing + Search
- **College cards** with name, location, fees, rating
- **Search** by college name
- **Filters** for location, fees, and courses
- **Pagination** for better performance
- **Fast, usable UI** with responsive design

### 🏫 College Detail Page
- **Overview** with fees, courses, and basic info
- **Multiple sections**: Courses, Placements, Reviews
- **Proper routing** with Next.js dynamic routes
- **Clean layout** with comprehensive college information

### ⚖️ Compare Colleges (HIGH PRIORITY FEATURE)
- **Select 2-3 colleges** for comparison
- **Comparison table** with fees, placement %, rating, location
- **Decision-focused** feature with visual indicators
- **Save comparisons** for later reference

### 🧠 College Predictor Tool
- **Input**: Exam (JEE/NEET/CET/COMEDK), rank, category
- **Output**: List of predicted colleges
- **Rule-based logic** with category considerations
- **User-friendly interface** with clear results

### 💬 Q&A / Discussion
- **Ask questions** about colleges and admissions
- **Answer questions** and help the community
- **List view** with pagination
- **Simple but functional** discussion system

### 🔐 Authentication + Saved Items
- **Login/Register** system with form validation
- **Save colleges** to personal list
- **Save comparisons** for future reference
- **User session** management

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Database**: In-memory database (mock data)
- **Styling**: Tailwind CSS with custom components
- **Icons**: Heroicons (inline SVG)
- **State Management**: React hooks
- **Routing**: Next.js App Router

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # College listing page
│   ├── college/[id]/page.tsx     # College detail page
│   ├── compare/page.tsx           # College comparison
│   ├── predictor/page.tsx         # College predictor
│   ├── qa/page.tsx               # Q&A discussion
│   ├── auth/
│   │   ├── login/page.tsx         # Login page
│   │   └── register/page.tsx      # Registration page
│   ├── layout.tsx                 # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── CollegeCard.tsx            # College card component
│   ├── SearchFilters.tsx          # Search and filter component
│   └── Pagination.tsx            # Pagination component
├── lib/
│   ├── database.ts                # Database operations
│   ├── mockData.ts                # Mock college data
│   └── prisma.ts                 # Prisma client
├── types/
│   └── index.ts                   # TypeScript type definitions
└── utils/                         # Utility functions
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd college-platform
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Data

The application uses **mock data** for demonstration purposes:

- **12 Colleges** including IITs, NITs, and private colleges
- **Real college information** with fees, ratings, placements
- **Mock Q&A** content for discussion feature
- **In-memory database** for development

## Features in Detail

### College Listing
- Grid layout with responsive design
- Real-time search functionality
- Multiple filter options
- Smooth pagination
- College cards with key information

### College Comparison
- Side-by-side comparison table
- Visual indicators for best values
- Support for 2-3 colleges
- Save comparison feature

### College Predictor
- Multiple exam support (JEE, NEET, CET, COMEDK)
- Category-based predictions
- Ranked results display
- User-friendly input forms

### Q&A System
- Ask and answer questions
- Community-driven content
- Pagination for questions
- Like system for answers

### Authentication
- User registration and login
- Form validation
- Session management
- Protected routes (can be extended)

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Backend (Railway/Render)
Since this is a full-stack Next.js app, the entire application can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify** with serverless functions
- **Railway** for full-stack deployment
- **Render** for Node.js deployment

### Environment Variables
Create `.env.local` for production:
```
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-secret-key
DATABASE_URL=your-database-connection
```

## Future Enhancements

- **Real database integration** (PostgreSQL/MySQL)
- **Advanced filtering** options
- **College reviews** with ratings
- **Admission guidance** section
- **Mobile app** development
- **AI-powered recommendations**
- **Real-time notifications**
- **College events** and updates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ for students seeking the right college**
