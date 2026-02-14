import { forwardRef } from 'react'

interface PageContentProps {
  children?: React.ReactNode
  className?: string
  variant?: 'cream' | 'blush' | 'lavender' | 'sage' | 'peach' | 'kraft'
}

const variantStyles: Record<string, string> = {
  cream: 'bg-cream',
  blush: 'bg-[#fff0f0] bg-gradient-to-br from-[#fff0f0] to-[#fce4ec]',
  lavender: 'bg-[#f5f0fa] bg-gradient-to-br from-[#f5f0fa] to-[#ede4f5]',
  sage: 'bg-[#f0f5f0] bg-gradient-to-br from-[#f0f5f0] to-[#e4ede4]',
  peach: 'bg-[#fff5ee] bg-gradient-to-br from-[#fff5ee] to-[#fde8d8]',
  kraft: 'bg-[#f0e4d0] bg-gradient-to-br from-[#f0e4d0] to-[#e8d8c0]',
}

const PageContent = forwardRef<HTMLDivElement, PageContentProps>(
  ({ children, className = '', variant = 'cream' }, ref) => {
    return (
      <div
        ref={ref}
        className={`page-edge paper-texture relative h-full w-full overflow-hidden ${variantStyles[variant]}`}
      >
        <div className={`relative z-[1] flex h-full w-full flex-col overflow-hidden ${className}`}>
          {children}
        </div>
      </div>
    )
  },
)

PageContent.displayName = 'PageContent'

export default PageContent
