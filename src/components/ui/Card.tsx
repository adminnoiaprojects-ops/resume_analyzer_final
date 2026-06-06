import { forwardRef, type HTMLAttributes } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  glow?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, glow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'glass rounded-2xl p-6',
          hover && 'transition-all duration-500 hover:bg-white/[0.06] hover:border-white/15 hover:shadow-[0_8px_32px_rgba(255,255,255,0.05)]',
          glow && 'shadow-[0_0_40px_rgba(255,255,255,0.03)]',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

type MotionCardProps = HTMLMotionProps<'div'> & {
  hover?: boolean
}

export function MotionCard({ className, hover = true, children, ...props }: MotionCardProps) {
  return (
    <motion.div
      className={cn(
        'glass rounded-2xl p-6',
        hover && 'transition-all duration-500 hover:bg-white/[0.06] hover:border-white/15',
        className
      )}
      whileHover={hover ? { y: -4, transition: { duration: 0.3 } } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  )
}
