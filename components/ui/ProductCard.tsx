'use client'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { MenuItem, formatPrice } from '@/lib/menu-data'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

type Props = {
  item: MenuItem
  variant?: 'default' | 'featured' | 'compact'
  index?: number
}

export default function ProductCard({ item, variant = 'default', index = 0 }: Props) {
  const navigate = useStore(s => s.navigate)

  const handleTap = () => navigate('item-detail', { itemId: item.id })

  if (variant === 'featured') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08, type: 'spring', stiffness: 300, damping: 30 }}
        onClick={handleTap}
        className="relative w-52 flex-shrink-0 rounded-3xl overflow-hidden cursor-pointer
                   shadow-warm-lg active:scale-[0.97] transition-transform duration-150"
      >
        {/* Image */}
        <div className="relative h-56 bg-cream-dark">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
        </div>

        {/* Badge */}
        {item.badge && (
          <div className="absolute top-3 left-3 bg-honey/95 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <span className="text-white text-[10px] font-semibold tracking-wide">{item.badge}</span>
          </div>
        )}

        {/* Quick add */}
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={e => { e.stopPropagation(); handleTap() }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full
                     flex items-center justify-center shadow-warm-sm"
        >
          <Plus size={16} strokeWidth={2.5} className="text-espresso" />
        </motion.button>

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="font-serif text-white text-base font-semibold leading-snug mb-1">
            {item.name}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-honey text-sm font-semibold">{formatPrice(item.price)}</span>
            {item.prepTime && (
              <span className="text-white/60 text-xs">{item.prepTime} min</span>
            )}
          </div>
        </div>
      </motion.div>
    )
  }

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.06, type: 'spring', stiffness: 300, damping: 30 }}
        onClick={handleTap}
        className="flex items-center gap-3 p-3 bg-white/70 rounded-2xl shadow-warm-sm
                   active:scale-[0.97] transition-transform duration-150 cursor-pointer"
      >
        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-cream-dark">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-espresso text-sm leading-snug truncate">{item.name}</p>
          <p className="text-espresso/50 text-xs mt-0.5 leading-relaxed line-clamp-1">{item.description}</p>
          <p className="text-honey font-semibold text-sm mt-1">{formatPrice(item.price)}</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          className="w-9 h-9 bg-espresso rounded-xl flex items-center justify-center flex-shrink-0"
        >
          <Plus size={18} strokeWidth={2.5} className="text-cream" />
        </motion.button>
      </motion.div>
    )
  }

  // Default grid card
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, type: 'spring', stiffness: 300, damping: 30 }}
      onClick={handleTap}
      className="relative bg-white/80 rounded-3xl overflow-hidden shadow-warm
                 active:scale-[0.97] transition-transform duration-150 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-40 bg-cream-dark overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        {item.badge && (
          <div className="absolute top-2.5 left-2.5 bg-honey px-2 py-0.5 rounded-full">
            <span className="text-white text-[9px] font-bold tracking-wider uppercase">{item.badge}</span>
          </div>
        )}
        {item.popular && !item.badge && (
          <div className="absolute top-2.5 left-2.5 bg-terracotta/90 px-2 py-0.5 rounded-full">
            <span className="text-white text-[9px] font-bold tracking-wider uppercase">Popular</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <p className="font-serif text-espresso font-semibold text-sm leading-snug mb-0.5 line-clamp-1">
          {item.name}
        </p>
        <p className="text-espresso/45 text-xs leading-relaxed line-clamp-2 mb-2.5">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-espresso font-bold text-sm">{formatPrice(item.price)}</span>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={e => { e.stopPropagation(); handleTap() }}
            className="w-8 h-8 bg-espresso rounded-xl flex items-center justify-center"
          >
            <Plus size={16} strokeWidth={2.5} className="text-cream" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
