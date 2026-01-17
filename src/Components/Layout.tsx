import { useState } from 'react'
import BlogList from './BlogList'
import BlogDetail from './BlogDetail'
import { Plus } from 'lucide-react'

export default function Layout() {
  const [selectedBlogId, setSelectedBlogId] = useState<number>()

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">CA</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">CA Monk</h1>
              <p className="text-sm text-gray-600">Blog</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Article
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-linear-to-r from-blue-50 to-indigo-50 px-6 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Stay updated with the latest trends in finance, accounting, and career growth.
          </h2>
          <p className="text-gray-600">
            Expert insights, practical tips, and industry analysis for Chartered Accountants and finance professionals.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Latest Articles</h3>
              <BlogList onSelectBlog={setSelectedBlogId} />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            {selectedBlogId ? (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <BlogDetail blogId={selectedBlogId} />
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Select an Article</h3>
                <p className="text-gray-600">Choose an article from the Latest Articles to start reading</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}