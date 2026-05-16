'use client'
import { motion } from 'framer-motion'
import { ShoppingBag, Bell, ChevronRight, Sparkles } from 'lucide-react'
import { useStore, cartCount } from '@/lib/store'
import { CATEGORIES, getFeaturedItems, getPopularItems } from '@/lib/menu-data'
import ProductCard from '@/components/ui/ProductCard'
import CategoryCard from '@/components/ui/CategoryCard'

const HOUR = new Date().getHours()
const GREETING = HOUR < 12 ? 'Good morning' : HOUR < 17 ? 'Good afternoon' : 'Good evening'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80',
]

export default function HomeScreen() {
  const navigate = useStore(s => s.navigate)
  const count = useStore(cartCount)
  const featured = getFeaturedItems()
  const popular = getPopularItems()
  const signatureItems = featured.filter(i => i.category === 'signature')

  return (
    <div className="w-full h-full bg-cream flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-hide scroll-smooth-ios pb-nav">

        {/* ── Hero Section ────────────────────────────────────── */}
        <div className="relative h-72 overflow-hidden">
          {/* Background image */}
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80"
            alt="Common Thread Cafe"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-espresso/20 to-cream" />

          {/* Status bar area */}
          <div className="status-bar-gutter" />

          {/* Header */}
          <div className="absolute top-0 left-0 right-0 flex items-start justify-between px-5 pt-safe">
            <div>
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-cream/70 text-xs uppercase tracking-widest font-medium"
              >
                {GREETING}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="font-serif text-cream text-2xl font-semibold mt-0.5"
              >
                Welcome to Common Thread
              </motion.h1>
            </div>

            <div className="flex gap-2 pt-1">
              <motion.button
                whileTap={{ scale: 0.88 }}
                className="w-10 h-10 glass rounded-2xl flex items-center justify-center"
              >
                <Bell size={18} strokeWidth={1.8} className="text-cream" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.88 }}
                onClick={() => navigate('cart')}
                className="w-10 h-10 glass rounded-2xl flex items-center justify-center relative"
              >
                <ShoppingBag size={18} strokeWidth={1.8} className="text-cream" />
                {count > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-terracotta rounded-full
                               flex items-center justify-center"
                  >
                    <span className="text-white text-[9px] font-bold">{count}</span>
                  </motion.div>
                )}
              </motion.button>
            </div>
          </div>

          {/* Hero badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-10 left-5"
          >
            <div className="flex items-center gap-2 bg-honey/90 backdrop-blur-sm
                            px-3 py-1.5 rounded-full shadow-warm-sm">
              <Sparkles size={12} className="text-white" />
              <span className="text-white text-xs font-semibold tracking-wide">
                New: Pistachio Cream Latte
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Quick Access Chips ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="px-5 -mt-2 mb-6"
        >
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {[
              { label: 'Order Now', action: () => navigate('menu') },
              { label: 'Signature ✦', action: () => navigate('menu', { categoryId: 'signature' }) },
              { label: 'Pastries 🥐', action: () => navigate('menu', { categoryId: 'pastries' }) },
              { label: 'Boutique ◈', action: () => navigate('retail') },
              { label: 'Staff View', action: () => navigate('staff') },
            ].map((chip, i) => (
              <motion.button
                key={chip.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.06 }}
                whileTap={{ scale: 0.93 }}
                onClick={chip.action}
                className={`flex-shrink-0 px-4 py-2.5 rounded-2xl text-[13px] font-medium
                           transition-all duration-200 shadow-warm-sm select-none
                           ${i === 0
                             ? 'bg-espresso text-cream'
                             : 'bg-white/80 text-espresso/80 border border-espresso/8'
                           }`}
              >
                {chip.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ── Signature Drinks (Featured) ──────────────────────── */}
        <section className="mb-8">
          <div className="flex items-end justify-between px-5 mb-4">
            <div>
              <p className="label-xs mb-1">House Originals</p>
              <h2 className="section-title">Signature Drinks</h2>
            </div>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate('menu', { categoryId: 'signature' })}
              className="flex items-center gap-1 text-honey text-sm font-semibold"
            >
              See all
              <ChevronRight size={14} strokeWidth={2.5} />
            </motion.button>
          </div>

          <div className="flex gap-4 px-5 overflow-x-auto scrollbar-hide pb-2 snap-x-mandatory">
            {signatureItems.map((item, i) => (
              <div key={item.id} className="snap-start">
                <ProductCard item={item} variant="featured" index={i} />
              </div>
            ))}
          </div>
        </section>

        {/* ── Categories Grid ──────────────────────────────────── */}
        <section className="mb-8 px-5">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="label-xs mb-1">Explore</p>
              <h2 className="section-title">Menu</h2>
            </div>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate('menu')}
              className="flex items-center gap-1 text-honey text-sm font-semibold"
            >
              All categories
              <ChevronRight size={14} strokeWidth={2.5} />
            </motion.button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.slice(0, 6).map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </section>

        {/* ── Popular Now ──────────────────────────────────────── */}
        <section className="mb-8 px-5">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="label-xs mb-1">Trending today</p>
              <h2 className="section-title">Popular Now</h2>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {popular.slice(0, 4).map((item, i) => (
              <ProductCard key={item.id} item={item} variant="compact" index={i} />
            ))}
          </div>
        </section>

        {/* ── Boutique Promo ───────────────────────────────────── */}
        <section className="mx-5 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            onClick={() => navigate('retail')}
            className="relative rounded-3xl overflow-hidden cursor-pointer active:scale-[0.97]
                       transition-transform duration-150 h-40"
          >
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80"
              alt="Boutique"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 to-espresso/25" />
            <div className="absolute inset-0 p-6 flex flex-col justify-center">
              <p className="label-xs text-cream/60 mb-1">Visit the</p>
              <h3 className="font-serif text-cream text-2xl font-semibold mb-3">
                Common Thread Boutique
              </h3>
              <div className="flex items-center gap-2 bg-cream/15 backdrop-blur-sm px-3 py-2
                              rounded-full w-fit border border-cream/20">
                <span className="text-cream text-xs font-semibold">Shop now</span>
                <ChevronRight size={12} strokeWidth={2.5} className="text-cream" />
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Footer ──────────────────────────────────────────── */}
        <div className="px-5 pb-4 text-center">
          <p className="text-espresso/25 text-[10px] tracking-widest uppercase font-light">
            Common Thread · Café & Boutique
          </p>
          <p className="text-espresso/20 text-[9px] mt-0.5">
            Order here · Pay here · Pick up at the counter
          </p>
        </div>

      </div>
    </div>
  )
}
