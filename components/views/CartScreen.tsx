'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Minus, Plus, ShoppingBag, Clock, ChevronRight, Leaf } from 'lucide-react'
import { useStore, cartSubtotal, CartItem } from '@/lib/store'
import { formatPrice } from '@/lib/menu-data'
import { formatCurrency, getCartItemSummary } from '@/lib/utils'
import PageHeader from '@/components/ui/PageHeader'

const TAX_RATE = 0.0875

export default function CartScreen() {
  const navigate = useStore(s => s.navigate)
  const cartItems = useStore(s => s.cartItems)
  const removeFromCart = useStore(s => s.removeFromCart)
  const updateQuantity = useStore(s => s.updateQuantity)
  const subtotal = useStore(cartSubtotal)
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  const maxPrepTime = cartItems.length
    ? Math.max(...cartItems.map(i => i.item.prepTime ?? 5)) + 2
    : 0

  if (cartItems.length === 0) {
    return (
      <div className="w-full h-full bg-cream flex flex-col">
        <PageHeader title="Your Order" showBack={false} />
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div className="w-24 h-24 bg-espresso/8 rounded-full flex items-center justify-center mb-6 mx-auto">
              <ShoppingBag size={36} strokeWidth={1.5} className="text-espresso/40" />
            </div>
          </motion.div>
          <h2 className="font-serif text-espresso text-xl font-semibold mb-2">Your bag is empty</h2>
          <p className="text-espresso/45 text-sm leading-relaxed mb-8">
            Add something delicious from our menu to get started.
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('menu')}
            className="btn-primary px-10"
          >
            Browse Menu
          </motion.button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full bg-cream flex flex-col overflow-hidden">
      <PageHeader title="Your Order" subtitle={`${cartItems.length} item${cartItems.length > 1 ? 's' : ''}`} showBack={false} />

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-48">

        {/* Prep time banner */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-5 mb-4 flex items-center gap-3 bg-sage/20 rounded-2xl px-4 py-3"
        >
          <Clock size={16} className="text-sage flex-shrink-0" />
          <p className="text-espresso/70 text-sm">
            Estimated prep time: <span className="font-semibold text-espresso">{maxPrepTime}–{maxPrepTime + 3} min</span>
          </p>
        </motion.div>

        {/* Items */}
        <div className="px-5 flex flex-col gap-3 mb-6">
          <AnimatePresence initial={false}>
            {cartItems.map((cartItem, i) => (
              <CartItemCard
                key={cartItem.cartId}
                cartItem={cartItem}
                index={i}
                onRemove={() => removeFromCart(cartItem.cartId)}
                onQuantityChange={qty => updateQuantity(cartItem.cartId, qty)}
                onEdit={() => navigate('item-detail', { itemId: cartItem.item.id })}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Add more */}
        <div className="px-5 mb-6">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('menu')}
            className="w-full flex items-center justify-between px-5 py-4 bg-white/70
                       rounded-2xl border border-dashed border-espresso/20 text-espresso/50"
          >
            <span className="text-sm font-medium">Add more items</span>
            <ChevronRight size={16} strokeWidth={2} />
          </motion.button>
        </div>

        {/* Order Summary */}
        <div className="mx-5 bg-white/80 rounded-3xl p-5 shadow-warm mb-4">
          <h3 className="font-serif text-espresso font-semibold text-base mb-4">Order Summary</h3>

          <div className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-espresso/60">Subtotal</span>
              <span className="text-espresso font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-espresso/60">Tax (8.75%)</span>
              <span className="text-espresso font-medium">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-espresso/60">Estimated prep</span>
              <span className="text-espresso font-medium">{maxPrepTime}–{maxPrepTime + 3} min</span>
            </div>
            <div className="h-px bg-espresso/8 my-1" />
            <div className="flex justify-between">
              <span className="text-espresso font-bold">Total</span>
              <span className="text-espresso font-bold text-lg">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {/* Sustainability note */}
        <div className="mx-5 flex items-center gap-2 text-sage">
          <Leaf size={13} />
          <p className="text-xs text-espresso/40">Packaging is compostable. Thank you!</p>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="absolute bottom-0 left-0 right-0 pb-safe bg-cream/95 backdrop-blur-xl
                      border-t border-espresso/8 px-5 pt-4 pb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-espresso/50 text-sm">Total</span>
          <span className="font-serif text-espresso text-xl font-bold">{formatCurrency(total)}</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('checkout')}
          className="w-full btn-primary flex items-center justify-center gap-2 text-base"
        >
          Proceed to Checkout
          <ChevronRight size={18} strokeWidth={2.5} />
        </motion.button>
      </div>
    </div>
  )
}

function CartItemCard({
  cartItem,
  index,
  onRemove,
  onQuantityChange,
  onEdit,
}: {
  cartItem: CartItem
  index: number
  onRemove: () => void
  onQuantityChange: (qty: number) => void
  onEdit: () => void
}) {
  const summary = getCartItemSummary(cartItem)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
      transition={{ delay: index * 0.06, type: 'spring', stiffness: 300, damping: 28 }}
      className="bg-white/80 rounded-3xl p-4 shadow-warm-sm"
    >
      <div className="flex gap-3">
        {/* Image */}
        <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-cream-dark">
          <img src={cartItem.item.image} alt={cartItem.item.name} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <h4 className="font-semibold text-espresso text-sm leading-snug flex-1 pr-2">
              {cartItem.item.name}
            </h4>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={onRemove}
              className="w-7 h-7 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0"
            >
              <Trash2 size={13} strokeWidth={2} className="text-red-400" />
            </motion.button>
          </div>

          {summary && (
            <p className="text-espresso/45 text-xs mt-0.5 leading-relaxed line-clamp-2">{summary}</p>
          )}

          {cartItem.note && (
            <p className="text-honey text-xs mt-1 italic">"{cartItem.note}"</p>
          )}

          <div className="flex items-center justify-between mt-2.5">
            {/* Price */}
            <span className="font-bold text-espresso text-sm">
              {formatCurrency(cartItem.totalPrice)}
            </span>

            {/* Quantity */}
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onQuantityChange(cartItem.quantity - 1)}
                className="w-7 h-7 rounded-xl bg-espresso/8 flex items-center justify-center"
              >
                <Minus size={13} strokeWidth={2.5} className="text-espresso" />
              </motion.button>
              <span className="text-espresso font-semibold text-sm w-5 text-center">
                {cartItem.quantity}
              </span>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onQuantityChange(cartItem.quantity + 1)}
                className="w-7 h-7 rounded-xl bg-espresso flex items-center justify-center"
              >
                <Plus size={13} strokeWidth={2.5} className="text-cream" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
