'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useStore } from '@/lib/store'
import { CATEGORIES, getItemsByCategory, MENU_ITEMS, type Category } from '@/lib/menu-data'
import PageHeader from '@/components/ui/PageHeader'
import ProductCard from '@/components/ui/ProductCard'
import CategoryCard from '@/components/ui/CategoryCard'

export default function MenuScreen() {
  const viewParams = useStore(s => s.viewParams)
  const selectedCategoryId = useStore(s => s.selectedCategoryId)
  const setSelectedCategory = useStore(s => s.setSelectedCategory)

  const initialCat = viewParams.categoryId ?? selectedCategoryId ?? null
  const [activeCat, setActiveCat] = useState<string | null>(initialCat)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    if (viewParams.categoryId) setActiveCat(viewParams.categoryId)
  }, [viewParams.categoryId])

  const activeCategory = CATEGORIES.find(c => c.id === activeCat)

  const items = (() => {
    let pool = activeCat ? getItemsByCategory(activeCat) : MENU_ITEMS
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      pool = pool.filter(
        i => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
      )
    }
    return pool
  })()

  const handleCatSelect = (id: string | null) => {
    setActiveCat(id)
    setSelectedCategory(id)
  }

  return (
    <div className="w-full h-full bg-cream flex flex-col overflow-hidden">

      {/* ── Header ──────────────────────────────────────────── */}
      {activeCategory ? (
        <div className="relative h-44 flex-shrink-0 overflow-hidden">
          <img
            src={activeCategory.image}
            alt={activeCategory.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/50 via-espresso/30 to-cream" />
          <PageHeader
            title={activeCategory.name}
            subtitle={activeCategory.description}
            transparent
            titleClassName="text-cream"
          />
        </div>
      ) : (
        <PageHeader
          title="Menu"
          subtitle="Order with love"
          showBack={false}
        />
      )}

      {/* ── Search bar ──────────────────────────────────────── */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-5"
          >
            <div className="relative py-3">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-espresso/40 pointer-events-none" />
              <input
                autoFocus
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search menu..."
                className="w-full bg-white/80 rounded-2xl pl-10 pr-4 py-3 text-sm text-espresso
                           placeholder:text-espresso/30 outline-none border border-espresso/10
                           shadow-warm-sm focus:border-honey/50 transition-colors"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Category pills + Search toggle ──────────────────── */}
      <div className="flex-shrink-0 px-5 py-3 flex items-center gap-3">
        <div className="flex-1 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => handleCatSelect(null)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all
                         ${!activeCat
                           ? 'bg-espresso text-cream shadow-warm-sm'
                           : 'bg-white/70 text-espresso/60 border border-espresso/10'
                         }`}
            >
              All
            </motion.button>
            {CATEGORIES.map(cat => (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleCatSelect(cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl
                           text-xs font-semibold transition-all whitespace-nowrap
                           ${activeCat === cat.id
                             ? 'bg-espresso text-cream shadow-warm-sm'
                             : 'bg-white/70 text-espresso/60 border border-espresso/10'
                           }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={() => setShowSearch(s => !s)}
          className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center
                     transition-all ${showSearch
                       ? 'bg-espresso text-cream'
                       : 'bg-white/70 text-espresso/60 border border-espresso/10'
                     }`}
        >
          <Search size={15} strokeWidth={2} />
        </motion.button>
      </div>

      {/* ── Grid ────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-5 pb-nav">
        <AnimatePresence mode="wait">
          {items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-48 text-center"
            >
              <p className="text-4xl mb-3">☕</p>
              <p className="text-espresso/50 font-medium">Nothing found</p>
              <p className="text-espresso/30 text-sm mt-1">Try a different search</p>
            </motion.div>
          ) : !activeCat ? (
            <motion.div key="cats" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Show category cards when "All" selected */}
              <div className="grid grid-cols-2 gap-3 pt-2 pb-4">
                {CATEGORIES.map((cat, i) => (
                  <CategoryCard key={cat.id} category={cat} index={i} />
                ))}
              </div>
              {/* Also show popular items */}
              <div className="mb-4">
                <h3 className="section-title mb-3">Today's Picks</h3>
                <div className="grid grid-cols-2 gap-3">
                  {MENU_ITEMS.filter(i => i.popular).slice(0, 4).map((item, i) => (
                    <ProductCard key={item.id} item={item} index={i} />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeCat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-2 gap-3 pt-2 pb-4"
            >
              {items.map((item, i) => (
                <ProductCard key={item.id} item={item} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
