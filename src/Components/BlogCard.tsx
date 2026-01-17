import type { Blog } from '../hooks/useBlogs'
import { timeAgo } from '../lib/utils'
import { Calendar, Clock, ChevronRight } from 'lucide-react'

interface BlogCardProps {
  blog: Blog
  onSelect: (id: number) => void
}

export default function BlogCard({ blog, onSelect }: BlogCardProps) {
  const wordCount = blog.content.split(/\s+/).length
  const readingTime = Math.ceil(wordCount / 200)

  return (
    <article 
      className="border-b border-gray-100 py-4 last:border-0 hover:bg-gray-50 px-2 rounded cursor-pointer transition-colors"
      onClick={() => onSelect(blog.id)}
    >
      <div className="flex items-start gap-3">
        {/* Category Badge */}
        <div className="shrink-0">
          <span className="inline-block px-3 py-1 text-xs font-bold uppercase bg-linear-to-r from-blue-50 to-blue-100 text-blue-800 rounded">
            {blog.category[0]}
          </span>
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
            <Calendar className="h-3 w-3" />
            <time>{timeAgo(blog.date)}</time>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 hover:text-blue-600 transition-colors mb-1">
            {blog.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2 truncate-2-lines">
            {blog.description}
          </p>
          
          {/* Meta Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{readingTime} min read</span>
              </div>
            </div>
            <button
              className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1"
              onClick={(e) => {
                e.stopPropagation()
                onSelect(blog.id)
              }}
            >
              Read more
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}