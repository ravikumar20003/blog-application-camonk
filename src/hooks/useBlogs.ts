import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

const API_URL = 'http://localhost:3001'

export interface Blog {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
}

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: async (): Promise<Blog[]> => {
      const response = await fetch(`${API_URL}/blogs`)
      if (!response.ok) throw new Error('Failed to fetch blogs')
      return response.json()
    },
  })
}

export const useBlog = (id?: number) => {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: async (): Promise<Blog> => {
      const response = await fetch(`${API_URL}/blogs/${id}`)
      if (!response.ok) throw new Error(`Failed to fetch blog with id ${id}`)
      return response.json()
    },
    enabled: !!id,
  })
}

export const useCreateBlog = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (newBlog: Omit<Blog, 'id' | 'date'>) => {
      const blogWithDate = {
        ...newBlog,
        date: new Date().toISOString(),
      }
      
      const response = await fetch(`${API_URL}/blogs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blogWithDate),
      })
      
      if (!response.ok) throw new Error('Failed to create blog')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })
}