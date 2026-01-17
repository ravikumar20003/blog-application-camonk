import { useBlog } from '../hooks/useBlogs'
import { Skeleton } from './UI/skeleton'
import { Calendar, Clock, Tag, Share2, User } from 'lucide-react'
import { formatDate } from '../lib/utils'
import { Button } from './UI/button'

interface BlogDetailProps {
  blogId?: number
}

export default function BlogDetail({ blogId }: BlogDetailProps) {
  const { data: blog, isLoading, error } = useBlog(blogId)

  if (!blogId) {
    return (
      <div className="flex items-center justify-center h-full min-h-100">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Select an Article</h3>
          <p className="text-gray-600">Choose an article from the Latest Articles to start reading</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="p-8">
        <Skeleton className="h-8 w-3/4 mb-4" />
        <div className="flex items-center gap-4 mb-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-64 w-full mb-8" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="flex flex-col items-center justify-center h-100 p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Article Not Found</h3>
        <p className="text-gray-600">The article you're looking for doesn't exist.</p>
      </div>
    )
  }

  const wordCount = blog.content.split(/\s+/).length
  const readingTime = Math.ceil(wordCount / 200)

  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{blog.title}</h1>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
          
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="flex flex-wrap gap-2">
                {blog.category.map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1 text-sm font-medium bg-blue-50 text-blue-700 rounded-lg flex items-center gap-1"
                  >
                    <Tag className="h-3 w-3" />
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(blog.date)}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{readingTime} min read</span>
              </div>
            </div>
          </div>

          {/* Author */}
          <div className="flex items-center gap-3 border-t border-b border-gray-200 py-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="font-medium text-gray-900">CA Monk Team</div>
              <div className="text-sm text-gray-500">Chartered Accountants & Finance Experts</div>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="mb-8">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-64 object-cover rounded-lg shadow"
          />
        </div>

        {/* Content */}
        <article className="prose max-w-none">
          <div className="mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              {blog.description}
            </p>
          </div>

          <div className="text-gray-700 leading-relaxed space-y-4">
            {blog.content.split('\n').map((paragraph, index) => (
              <p key={index} className="text-gray-700">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Quote if exists */}
          {blog.content.includes('"') && (
            <blockquote className="border-l-4 border-blue-400 pl-6 py-2 bg-blue-50 italic text-gray-700 my-6">
              "{blog.content.match(/"([^"]+)"/)?.[1]}"
            </blockquote>
          )}
        </article>

        {/* Tags */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {blog.category.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full"
              >
                #{cat.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}