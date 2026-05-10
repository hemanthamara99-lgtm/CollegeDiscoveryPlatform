'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Question, Answer } from '@/types'
import { getQuestions, createQuestion, createAnswer } from '@/lib/database-fallback'

export default function QAPage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [showAskForm, setShowAskForm] = useState(false)
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null)
  
  // Form states
  const [newQuestion, setNewQuestion] = useState({ title: '', content: '' })
  const [newAnswers, setNewAnswers] = useState<{ [key: string]: string }>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchQuestions()
  }, [currentPage])

  const fetchQuestions = async () => {
    setLoading(true)
    try {
      const result = await getQuestions(currentPage, 10)
      setQuestions(result.questions)
      setTotalPages(result.totalPages)
    } catch (error) {
      console.error('Error fetching questions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAskQuestion = async () => {
    if (!newQuestion.title.trim() || !newQuestion.content.trim()) {
      return
    }

    setSubmitting(true)
    try {
      // Mock user ID - in real app, this would come from auth
      const mockUserId = 'user1'
      await createQuestion({
        userId: mockUserId,
        title: newQuestion.title,
        content: newQuestion.content
      })
      
      setNewQuestion({ title: '', content: '' })
      setShowAskForm(false)
      fetchQuestions()
    } catch (error) {
      console.error('Error creating question:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleAnswerQuestion = async (questionId: string) => {
    const answerContent = newAnswers[questionId]
    if (!answerContent?.trim()) {
      return
    }

    setSubmitting(true)
    try {
      // Mock user ID - in real app, this would come from auth
      const mockUserId = 'user1'
      await createAnswer({
        userId: mockUserId,
        questionId,
        content: answerContent
      })
      
      setNewAnswers({ ...newAnswers, [questionId]: '' })
      fetchQuestions()
    } catch (error) {
      console.error('Error creating answer:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const toggleQuestionExpansion = (questionId: string) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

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
              <h1 className="text-xl font-semibold text-gray-900">Q&A Discussion</h1>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-primary-600 font-medium">
                Colleges
              </Link>
              <Link href="/compare" className="text-gray-600 hover:text-primary-600 font-medium">
                Compare
              </Link>
              <Link href="/predictor" className="text-gray-600 hover:text-primary-600 font-medium">
                Predictor
              </Link>
              <Link href="/qa" className="text-primary-600 font-medium">
                Q&A
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ask Question Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowAskForm(!showAskForm)}
            className="px-6 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium"
          >
            Ask a Question
          </button>
        </div>

        {/* Ask Question Form */}
        {showAskForm && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Ask Your Question</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Question Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={newQuestion.title}
                  onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                  placeholder="What's your question about?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                  Details
                </label>
                <textarea
                  id="content"
                  value={newQuestion.content}
                  onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                  placeholder="Provide more details about your question..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAskQuestion}
                  disabled={submitting || !newQuestion.title.trim() || !newQuestion.content.trim()}
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? 'Posting...' : 'Post Question'}
                </button>
                <button
                  onClick={() => setShowAskForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-6">
          {questions.map((question) => (
            <div key={question.id} className="bg-white rounded-lg shadow-sm p-6">
              {/* Question Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {question.title}
                  </h3>
                  <p className="text-gray-700 mb-3">
                    {question.content}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>Asked by User</span>
                    <span className="mx-2">•</span>
                    <span>{formatDate(question.createdAt)}</span>
                    <span className="mx-2">•</span>
                    <span>{question.answers.length} answers</span>
                  </div>
                </div>
              </div>

              {/* Answers Preview */}
              {question.answers.length > 0 && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Answers ({question.answers.length})</h4>
                    <button
                      onClick={() => toggleQuestionExpansion(question.id)}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      {expandedQuestion === question.id ? 'Show Less' : 'Show All'}
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(expandedQuestion === question.id ? question.answers : question.answers.slice(0, 2)).map((answer) => (
                      <div key={answer.id} className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-700 mb-2">{answer.content}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>Answered by User</span>
                          <div className="flex items-center gap-4">
                            <span>{formatDate(answer.createdAt)}</span>
                            <div className="flex items-center">
                              <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                              </svg>
                              <span>{answer.likes}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add Answer */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                <h4 className="font-medium text-gray-900 mb-3">Your Answer</h4>
                <div className="space-y-3">
                  <textarea
                    value={newAnswers[question.id] || ''}
                    onChange={(e) => setNewAnswers({ ...newAnswers, [question.id]: e.target.value })}
                    placeholder="Share your knowledge and help others..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  />
                  <button
                    onClick={() => handleAnswerQuestion(question.id)}
                    disabled={submitting || !newAnswers[question.id]?.trim()}
                    className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    {submitting ? 'Posting...' : 'Post Answer'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {questions.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No questions yet</h3>
            <p className="text-gray-600 mb-4">
              Be the first to ask a question and help build the community
            </p>
            <button
              onClick={() => setShowAskForm(true)}
              className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
            >
              Ask First Question
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === page
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
