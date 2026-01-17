import { useState } from 'react'
import { useCreateBlog } from '../hooks/useBlogs'
import { Button } from './UI/button'
import { Input } from './UI/input'
import { Textarea } from './UI/textarea'
import { Label } from './UI/label'
import { Card, CardContent, CardHeader, CardTitle } from './UI/card'
import { Plus, X } from 'lucide-react'

interface BlogFormData {
  title: string
  description: string
  content: string
  coverImage: string
  category: string[]
}

export default function BlogForm() {
  const [formData, setFormData] = useState<BlogFormData>({
    title: '',
    description: '',
    content: '',
    coverImage: '',
    category: []
  })
  
  const [newCategory, setNewCategory] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const createBlogMutation = useCreateBlog()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      await createBlogMutation.mutateAsync(formData)
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        content: '',
        coverImage: '',
        category: []
      })
      
      alert('Blog created successfully!')
    } catch (error) {
      alert('Failed to create blog. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const addCategory = () => {
    if (newCategory.trim() && !formData.category.includes(newCategory.trim().toUpperCase())) {
      setFormData({
        ...formData,
        category: [...formData.category, newCategory.trim().toUpperCase()]
      })
      setNewCategory('')
    }
  }

  const removeCategory = (catToRemove: string) => {
    setFormData({
      ...formData,
      category: formData.category.filter(cat => cat !== catToRemove)
    })
  }

  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle>Create New Blog</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Enter blog title"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Enter blog description"
              rows={3}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              placeholder="Enter blog content"
              rows={6}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover Image URL</Label>
            <Input
              id="coverImage"
              type="url"
              value={formData.coverImage}
              onChange={(e) => setFormData({...formData, coverImage: e.target.value})}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label>Categories</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Enter category (e.g., TECH)"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCategory())}
              />
              <Button type="button" onClick={addCategory} variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {formData.category.map((cat) => (
                <div
                  key={cat}
                  className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm"
                >
                  {cat}
                  <button
                    type="button"
                    onClick={() => removeCategory(cat)}
                    className="hover:text-blue-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <Button 
            type="submit" 
            disabled={isSubmitting || createBlogMutation.isPending}
            className="w-full"
          >
            {isSubmitting || createBlogMutation.isPending ? 'Creating...' : 'Create Blog'}
          </Button>
        </CardContent>
      </form>
    </Card>
  )
}