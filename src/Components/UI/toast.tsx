import * as React from "react"
import { cn } from "../../lib/utils"

interface ToastProps {
  title?: string
  description?: string
  variant?: 'default' | 'destructive'
}

export const Toaster = () => {
  return null // In a real implementation, you'd use a toast library like sonner
}

export const Toast: React.FC<ToastProps> = ({ 
  title, 
  description, 
  variant = 'default' 
}) => {
  return (
    <div className={cn(
      "fixed top-4 right-4 z-50 w-full max-w-sm rounded-lg shadow-lg p-4",
      variant === 'default' ? "bg-white border" : "bg-red-50 border border-red-200"
    )}>
      {title && <div className="font-semibold">{title}</div>}
      {description && <div className="text-sm mt-1">{description}</div>}
    </div>
  )
}