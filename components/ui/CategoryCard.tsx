'use client'
import { motion } from 'framer-motion'
import { Category } from '@/lib/menu-data'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

type Props = {
  category: Category
  index?: number
  variant?: 'grid' | 'pill'
  active?: boolean
}

export default function CategoryCard({ category, index = 0, variant = 'grid', active = false }: Props) {
  const navigate = useStore(s => s.navigate)
  const setSelectedCategory = useStore(s => s.setSelectedCategory)

  const handleTap = () => {
    setSelectedCategory(category.id)
    navigate('menu', { categoryId: category.id })
  }

  if (variant === 'pill') {
    return (
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={handleTap}
        className={cn(
          'flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium',
          'transition-all duration-200 select-none',
          active
            ? 'bg-espresso text-cream shadow-warm-sm'
            : 'bg-white/70 text-espresso/70 border border-espresso/10'
        )}
      >
        <span className="text-base">{category.emoji}</span>
        <span>{category.name}</span>
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, type: 'spring', stiffness: 300, damping: 28 }}
      onClick={handleTap}
      className="relative rounded-3xl overflow-hidden cursor-pointer
                 active:scale-[0.96] transition-transform duration-150 aspect-[4/3]"
    >
      {/* Background image */}
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(145deg, ${category.accent}dd 0%, ${category.accent}55 50%, transparent 100%)`,
          mixBlendMode: 'multiply',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 p-4 flex flex-col justify-end">
        <div
          className="w-7 h-7 rounded-xl flex items-center justify-center mb-1.5 text-sm"
          style={{ background: `${category.accent}33`, backdropFilter: 'blur(8px)' }}
        >
          {category.emoji}
        </div>
        <h3 className="font-serif text-white font-semibold text-sm leading-snug">
          {category.name}
        </h3>
        <p className="text-white/60 text-[10px] mt-0.5 leading-tight line-clamp-1">
          {category.description}
        </p>
      </div>

      {/* Shine */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/8 to-transparent pointer-events-none" />
    </motion.div>
  )
}
