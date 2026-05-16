'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Heart, Tag } from 'lucide-react'
import { useStore } from '@/lib/store'
import { MENU_ITEMS, CATEGORIES, formatPrice, formatPriceRange, MenuItem } from '@/lib/menu-data'
import PageHeader from '@/components/ui/PageHeader'

const RETAIL_CATS = [
  { id: 'all',      label: 'All' },
  { id: 'home',     label: 'Home' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'coffee',   label: 'Coffee' },
  { id: 'gifting',  label: 'Gifting' },
]

export default function RetailScreen() {
  const navigate = useStore(s => s.navigate)
  const addToCart = useStore(s => s.addToCart)
  const [activeCat, setActiveCat] = useState('all')
  const [liked, setLiked] = useState<Set<string>>(new Set())

  const retailItems = MENU_ITEMS.filter(i => i.category === 'retail')

  const filtered = activeCat === 'all'
    ? retailItems
    : retailItems.filter(i => i.tags?.includes(activeCat))

  const toggleLike = (id: string) => {
    setLiked(s => {
      const next = new Set(s)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  const handleAdd = (item: MenuItem) => {
    addToCart(item, 1, {}, '', item.price)
  }

  return (
    <div className="w-full h-full bg-cream flex flex-col overflow-hidden">
      {/* Hero */}
      <div className="relative h-36 flex-shrink-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80"
          alt="Common Thread Boutique"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/55 via-espresso/30 to-cream" />
        <PageHeader
          title="Common Thread Boutique"
          subtitle="Curated objects & wearables"
          showBack={false}
          transparent
          titleClassName="text-cream"
        />
      </div>

      {/* Category pills */}
      <div className="px-5 py-3 flex-shrink-0">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {RETAIL_CATS.map(cat => (
            <motion.button
              key={cat.id}
              whileTap={{ scale: 0.92 }}
              onClick={() => setActiveCat(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold
                         transition-all border
                         ${activeCat === cat.id
                           ? 'bg-espresso text-cream border-espresso'
                           : 'bg-white/70 text-espresso/60 border-espresso/12'
                         }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-5 pb-nav">
        {/* Hero promo banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-32 rounded-3xl overflow-hidden mb-5 cursor-pointer"
        >
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80"
            alt="Boutique"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 to-transparent" />
          <div className="absolute inset-0 p-5 flex flex-col justify-center">
            <p className="text-cream/60 text-xs uppercase tracking-widest">This week</p>
            <h3 className="font-serif text-cream text-xl font-semibold">New Arrivals</h3>
            <p className="text-cream/50 text-xs mt-1">Seasonal collection • Limited stock</p>
          </div>
          <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-1
                          bg-cream/15 backdrop-blur-sm px-3 py-1.5 rounded-full border border-cream/20">
            <Tag size={11} className="text-cream" />
            <span className="text-cream text-xs font-semibold">Shop</span>
          </div>
        </motion.div>

        {/* Product grid - masonry-like with alternating sizes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid grid-cols-2 gap-3 pb-4">
              {filtered.map((item, i) => (
                <RetailCard
                  key={item.id}
                  item={item}
                  index={i}
                  liked={liked.has(item.id)}
                  onLike={() => toggleLike(item.id)}
                  onAdd={() => handleAdd(item)}
                  onTap={() => navigate('item-detail', { itemId: item.id })}
                  tall={i % 5 === 0}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Inventory note */}
        <div className="text-center pb-4">
          <p className="text-espresso/30 text-xs">
            In-store prices may vary • Tap to see details
          </p>
        </div>
      </div>
    </div>
  )
}

function RetailCard({
  item, index, liked, onLike, onAdd, onTap, tall,
}: {
  item: MenuItem
  index: number
  liked: boolean
  onLike: () => void
  onAdd: () => void
  onTap: () => void
  tall?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, type: 'spring', stiffness: 300, damping: 28 }}
      onClick={onTap}
      className={`relative bg-white/80 rounded-3xl overflow-hidden shadow-warm
                 cursor-pointer active:scale-[0.97] transition-transform duration-150
                 ${tall ? 'row-span-2' : ''}`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden bg-cream-dark ${tall ? 'h-52' : 'h-36'}`}>
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

        {/* Like button */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={e => { e.stopPropagation(); onLike() }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/80
                     backdrop-blur-sm flex items-center justify-center shadow-warm-sm"
        >
          <Heart
            size={14}
            strokeWidth={2}
            className={liked ? 'fill-terracotta text-terracotta' : 'text-espresso/50'}
          />
        </motion.button>

        {/* New badge */}
        {index < 2 && (
          <div className="absolute top-2.5 left-2.5 bg-espresso/80 backdrop-blur-sm
                          px-2 py-0.5 rounded-full">
            <span className="text-cream text-[9px] font-bold uppercase tracking-wider">New</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="font-serif text-espresso font-semibold text-sm leading-snug mb-0.5">
          {item.name}
        </p>
        <p className="text-espresso/40 text-[11px] leading-relaxed line-clamp-2 mb-2.5">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-espresso text-sm">
              {item.priceRange ? formatPriceRange(item.priceRange) : formatPrice(item.price)}
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={e => { e.stopPropagation(); onAdd() }}
            className="w-8 h-8 bg-espresso rounded-xl flex items-center justify-center"
          >
            <Plus size={15} strokeWidth={2.5} className="text-cream" />
          </motion.button>
        </div>

        {/* Tags */}
        {item.tags && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {item.tags.slice(0, 2).map(tag => (
              <span key={tag}
                className="text-[9px] bg-espresso/6 text-espresso/40 px-1.5 py-0.5
                           rounded-full uppercase tracking-wider font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
