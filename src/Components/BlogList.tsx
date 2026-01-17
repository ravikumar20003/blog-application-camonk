import { useBlogs } from '../hooks/useBlogs'
import BlogCard from './BlogCard'
import { Skeleton } from './UI/skeleton'
import { AlertCircle } from 'lucide-react'

interface BlogListProps {
  onSelectBlog: (id: number) => void
}

export default function BlogList({ onSelectBlog }: BlogListProps) {
  const { data: blogs, isLoading, error } = useBlogs()

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="border-b border-gray-100 py-4">
            <div className="flex items-start gap-3">
              <Skeleton className="h-6 w-20" />
              <div className="flex-1">
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-2/3 mb-3" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold mb-2">Failed to load blogs</h3>
        <p className="text-gray-600">Please try again later</p>
      </div>
    )
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No blogs found. Create your first blog!</p>
      </div>
    )
  }

  return (
    <div className="space-y-0">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onSelect={onSelectBlog}
        />
      ))}
    </div>
  )
}