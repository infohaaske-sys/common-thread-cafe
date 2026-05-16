'use client'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Heart, Share2, Clock, Check } from 'lucide-react'
import { useStore } from '@/lib/store'
import { getItemById, formatPrice, type ModifierGroup } from '@/lib/menu-data'
import { computeItemPrice, getDefaultModifiers } from '@/lib/utils'
import PageHeader from '@/components/ui/PageHeader'

export default function ItemDetailScreen() {
  const viewParams = useStore(s => s.viewParams)
  const addToCart = useStore(s => s.addToCart)
  const navigate = useStore(s => s.navigate)

  const item = getItemById(viewParams.itemId ?? '')

  const [quantity, setQuantity] = useState(1)
  const [modifiers, setModifiers] = useState(() => getDefaultModifiers(item ?? ({} as any)))
  const [note, setNote] = useState('')
  const [liked, setLiked] = useState(false)
  const [adding, setAdding] = useState(false)

  const unitPrice = useMemo(
    () => item ? computeItemPrice(item, modifiers) : 0,
    [item, modifiers]
  )

  if (!item) return null

  const handleModifierSelect = (group: ModifierGroup, optionId: string) => {
    setModifiers(prev => {
      if (group.type === 'multi') {
        const current = (prev[group.id] as string[]) ?? []
        const next = current.includes(optionId)
          ? current.filter(id => id !== optionId)
          : [...current, optionId]
        return { ...prev, [group.id]: next }
      } else {
        return { ...prev, [group.id]: optionId }
      }
    })
  }

  const handleAddToCart = () => {
    setAdding(true)
    setTimeout(() => {
      addToCart(item, quantity, modifiers, note, unitPrice)
      setTimeout(() => {
        navigate('menu')
      }, 600)
    }, 300)
  }

  return (
    <div className="w-full h-full bg-cream flex flex-col overflow-hidden">

      {/* ── Hero Image ───────────────────────────────────────── */}
      <div className="relative flex-shrink-0" style={{ height: '48%' }}>
        <img
          src={item.image}
          alt={item.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-cream" />

        {/* Header overlaid on image */}
        <div className="absolute top-0 left-0 right-0">
          <PageHeader
            showBack
            showCart
            transparent
          />
        </div>

        {/* Like + share */}
        <div className="absolute top-0 right-5 flex gap-2 pt-safe mt-3">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setLiked(l => !l)}
            className="w-10 h-10 glass rounded-2xl flex items-center justify-center"
          >
            <Heart
              size={18}
              strokeWidth={2}
              className={liked ? 'fill-terracotta text-terracotta' : 'text-white'}
            />
          </motion.button>
        </div>

        {/* Badge */}
        {item.badge && (
          <div className="absolute bottom-6 left-5 bg-honey px-3 py-1 rounded-full shadow-warm-sm">
            <span className="text-white text-xs font-semibold">{item.badge}</span>
          </div>
        )}
      </div>

      {/* ── Detail Panel ─────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="px-5 pt-4 pb-36">

          {/* Name + Price */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 pr-4">
              <h1 className="font-serif text-espresso text-2xl font-semibold leading-snug">
                {item.name}
              </h1>
              {item.tags && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {item.tags.map(tag => (
                    <span key={tag}
                      className="bg-espresso/8 text-espresso/60 text-[10px] px-2 py-0.5
                                 rounded-full font-medium uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col items-end">
              <span className="font-serif text-espresso text-2xl font-bold">
                {formatPrice(unitPrice * quantity)}
              </span>
              {quantity > 1 && (
                <span className="text-espresso/40 text-xs">{formatPrice(unitPrice)} each</span>
              )}
            </div>
          </div>

          {/* Prep time */}
          {item.prepTime && (
            <div className="flex items-center gap-1.5 mb-4">
              <Clock size={13} className="text-espresso/40" />
              <span className="text-espresso/40 text-xs">{item.prepTime}–{item.prepTime + 2} min prep</span>
            </div>
          )}

          {/* Description */}
          <p className="text-espresso/60 text-sm leading-relaxed mb-6">
            {item.description}
          </p>

          {/* Divider */}
          <div className="h-px bg-espresso/8 mb-6" />

          {/* ── Modifiers ──────────────────────────────────────── */}
          {item.modifiers?.map(group => (
            <div key={group.id} className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-espresso text-sm">{group.label}</h3>
                {group.required && (
                  <span className="text-[10px] bg-terracotta/15 text-terracotta px-2 py-0.5
                                   rounded-full font-semibold uppercase tracking-wide">
                    Required
                  </span>
                )}
              </div>

              {group.type === 'multi' ? (
                <div className="flex flex-wrap gap-2">
                  {group.options.map(opt => {
                    const selected = (modifiers[group.id] as string[] ?? []).includes(opt.id)
                    return (
                      <motion.button
                        key={opt.id}
                        whileTap={{ scale: 0.93 }}
                        onClick={() => handleModifierSelect(group, opt.id)}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm
                                   font-medium transition-all border
                                   ${selected
                                     ? 'bg-espresso text-cream border-espresso'
                                     : 'bg-white/70 text-espresso/70 border-espresso/12'
                                   }`}
                      >
                        {selected && <Check size={12} strokeWidth={3} />}
                        {opt.label}
                        {opt.priceAdj && (
                          <span className={selected ? 'text-cream/60' : 'text-espresso/40'}>
                            +{formatPrice(opt.priceAdj)}
                          </span>
                        )}
                      </motion.button>
                    )
                  })}
                </div>
              ) : group.type === 'toggle' ? (
                <div className="flex gap-2">
                  {group.options.map(opt => {
                    const selected = modifiers[group.id] === opt.id
                    return (
                      <motion.button
                        key={opt.id}
                        whileTap={{ scale: 0.93 }}
                        onClick={() => handleModifierSelect(group, opt.id)}
                        className={`flex-1 py-3 rounded-2xl text-sm font-semibold transition-all
                                   ${selected
                                     ? 'bg-espresso text-cream shadow-warm-sm'
                                     : 'bg-white/70 text-espresso/60 border border-espresso/10'
                                   }`}
                      >
                        {opt.label}
                      </motion.button>
                    )
                  })}
                </div>
              ) : (
                /* single select */
                <div className="flex flex-wrap gap-2">
                  {group.options.map(opt => {
                    const selected = modifiers[group.id] === opt.id
                    return (
                      <motion.button
                        key={opt.id}
                        whileTap={{ scale: 0.93 }}
                        onClick={() => handleModifierSelect(group, opt.id)}
                        className={`flex items-center gap-1 px-3.5 py-2.5 rounded-2xl text-sm
                                   font-medium transition-all border
                                   ${selected
                                     ? 'bg-espresso text-cream border-espresso shadow-warm-sm'
                                     : 'bg-white/70 text-espresso/70 border-espresso/12'
                                   }`}
                      >
                        {opt.label}
                        {opt.priceAdj && (
                          <span className={`text-xs ${selected ? 'text-cream/60' : 'text-espresso/40'}`}>
                            {opt.priceAdj > 0 ? '+' : ''}{formatPrice(opt.priceAdj)}
                          </span>
                        )}
                      </motion.button>
                    )
                  })}
                </div>
              )}
            </div>
          ))}

          {/* ── Special Instructions ─────────────────────────── */}
          <div className="mb-6">
            <h3 className="font-semibold text-espresso text-sm mb-3">Special Instructions</h3>
            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Any allergies, preferences, or requests..."
              rows={3}
              className="w-full bg-white/70 rounded-2xl p-4 text-sm text-espresso
                         placeholder:text-espresso/30 outline-none border border-espresso/10
                         resize-none focus:border-honey/40 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* ── Sticky Footer CTA ────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 pb-safe bg-cream/95 backdrop-blur-xl
                      border-t border-espresso/8 px-5 pt-4 pb-6">
        <div className="flex items-center gap-4">
          {/* Quantity */}
          <div className="flex items-center gap-3 bg-white/80 rounded-2xl px-1 py-1
                          border border-espresso/10 shadow-warm-sm">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-9 h-9 rounded-xl bg-espresso/8 flex items-center justify-center"
            >
              <Minus size={16} strokeWidth={2.5} className="text-espresso" />
            </motion.button>
            <span className="w-5 text-center font-bold text-espresso text-lg">{quantity}</span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => setQuantity(q => q + 1)}
              className="w-9 h-9 rounded-xl bg-espresso flex items-center justify-center"
            >
              <Plus size={16} strokeWidth={2.5} className="text-cream" />
            </motion.button>
          </div>

          {/* Add to cart */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleAddToCart}
            disabled={adding}
            className="flex-1 btn-primary flex items-center justify-center gap-2"
          >
            <AnimatePresence mode="wait">
              {adding ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-2"
                >
                  <Check size={18} strokeWidth={3} />
                  <span>Added!</span>
                </motion.div>
              ) : (
                <motion.div
                  key="add"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <Plus size={18} strokeWidth={2.5} />
                  <span>Add to Order · {formatPrice(unitPrice * quantity)}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
