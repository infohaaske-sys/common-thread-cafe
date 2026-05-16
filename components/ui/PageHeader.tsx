'use client'
import { motion } from 'framer-motion'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { useStore, cartCount } from '@/lib/store'
import { cn } from '@/lib/utils'

type Props = {
  title?: string
  subtitle?: string
  showBack?: boolean
  showCart?: boolean
  transparent?: boolean
  className?: string
  titleClassName?: string
  right?: React.ReactNode
}

export default function PageHeader({
  title,
  subtitle,
  showBack = true,
  showCart = true,
  transparent = false,
  className,
  titleClassName,
  right,
}: Props) {
  const goBack = useStore(s => s.goBack)
  const navigate = useStore(s => s.navigate)
  const count = useStore(cartCount)

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={cn(
        'flex items-center justify-between px-5 pt-safe pb-4 z-30 relative',
        !transparent && 'bg-cream/80 backdrop-blur-xl border-b border-espresso/6',
        className
      )}
    >
      {/* Left */}
      <div className="w-10">
        {showBack && (
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={goBack}
            className="w-10 h-10 bg-white/70 rounded-2xl flex items-center justify-center
                       shadow-warm-sm border border-espresso/8"
          >
            <ArrowLeft size={18} strokeWidth={2} className="text-espresso" />
          </motion.button>
        )}
      </div>

      {/* Center */}
      <div className="flex-1 text-center px-3">
        {title && (
          <h1 className={cn('font-serif text-espresso font-semibold text-lg leading-snug', titleClassName)}>
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-espresso/45 text-xs mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* Right */}
      <div className="w-10 flex justify-end">
        {right ?? (showCart && (
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => navigate('cart')}
            className="w-10 h-10 bg-white/70 rounded-2xl flex items-center justify-center
                       shadow-warm-sm border border-espresso/8 relative"
          >
            <ShoppingBag size={18} strokeWidth={1.8} className="text-espresso" />
            {count > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] min-h-[18px]
                           bg-terracotta rounded-full flex items-center justify-center"
              >
                <span className="text-white text-[9px] font-bold">{count}</span>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
