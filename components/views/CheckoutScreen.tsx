'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CreditCard, Lock, ChevronRight, Check, ChevronDown, ChevronUp, Smartphone } from 'lucide-react'
import { useStore, cartSubtotal } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'
import PageHeader from '@/components/ui/PageHeader'

const TAX_RATE = 0.0875

type PaymentMethod = 'apple-pay' | 'card'

export default function CheckoutScreen() {
  const navigate = useStore(s => s.navigate)
  const placeOrder = useStore(s => s.placeOrder)
  const cartItems = useStore(s => s.cartItems)
  const subtotal = useStore(cartSubtotal)
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [payMethod, setPayMethod] = useState<PaymentMethod>('apple-pay')
  const [cardNum, setCardNum] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [summaryOpen, setSummaryOpen] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [done, setDone] = useState(false)

  const canSubmit = name.trim().length > 1 && (
    payMethod === 'apple-pay' ||
    (cardNum.replace(/\s/g, '').length === 16 && cardExpiry.length === 5 && cardCvv.length >= 3)
  )

  const handlePlaceOrder = () => {
    if (!canSubmit || processing) return
    setProcessing(true)
    setDone(false)

    setTimeout(() => {
      setDone(true)
      setTimeout(() => {
        placeOrder(name, payMethod === 'apple-pay' ? 'Apple Pay' : 'Card')
      }, 800)
    }, 1800)
  }

  const formatCard = (val: string) =>
    val.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})/g, '$1 ').trim()

  const formatExpiry = (val: string) => {
    const d = val.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  }

  if (processing) {
    return (
      <div className="w-full h-full bg-cream flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center text-center px-8"
        >
          {!done ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 rounded-full border-4 border-espresso/15 border-t-espresso mb-6"
              />
              <p className="font-serif text-espresso text-xl font-semibold">Processing payment…</p>
              <p className="text-espresso/40 text-sm mt-2">Please wait</p>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-sage/20 rounded-full flex items-center justify-center mb-6">
                <Check size={36} strokeWidth={2.5} className="text-sage" />
              </div>
              <p className="font-serif text-espresso text-2xl font-semibold">Order placed!</p>
              <p className="text-espresso/45 text-sm mt-2">Taking you to order tracking…</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    )
  }

  return (
    <div className="w-full h-full bg-cream flex flex-col overflow-hidden">
      <PageHeader title="Checkout" showCart={false} />

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-36">

        {/* ── Order Summary (collapsible) ───────────────────── */}
        <div className="mx-5 mb-5">
          <motion.button
            onClick={() => setSummaryOpen(o => !o)}
            className="w-full flex items-center justify-between bg-white/80 rounded-2xl
                       px-5 py-4 shadow-warm-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-espresso/8 rounded-xl flex items-center justify-center">
                <span className="text-espresso text-xs font-bold">{cartItems.length}</span>
              </div>
              <span className="font-semibold text-espresso text-sm">
                {cartItems.length} item{cartItems.length > 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-espresso">{formatCurrency(total)}</span>
              {summaryOpen
                ? <ChevronUp size={16} className="text-espresso/40" />
                : <ChevronDown size={16} className="text-espresso/40" />}
            </div>
          </motion.button>

          <AnimatePresence>
            {summaryOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-white/60 rounded-b-2xl px-5 pt-3 pb-4 border-t border-espresso/8">
                  {cartItems.map(ci => (
                    <div key={ci.cartId} className="flex justify-between py-2 border-b border-espresso/6 last:border-0">
                      <span className="text-espresso/70 text-sm flex-1">
                        {ci.quantity}× {ci.item.name}
                      </span>
                      <span className="text-espresso font-medium text-sm">{formatCurrency(ci.totalPrice)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2.5">
                    <span className="text-espresso/50 text-xs">Tax</span>
                    <span className="text-espresso/50 text-xs">{formatCurrency(tax)}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Pickup Details ───────────────────────────────── */}
        <div className="mx-5 mb-5">
          <h3 className="font-serif text-espresso font-semibold text-base mb-3 px-1">
            Pickup Details
          </h3>
          <div className="bg-white/80 rounded-3xl p-5 shadow-warm-sm space-y-3">
            <div>
              <label className="label-xs mb-2 block">Name for order</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="First name"
                className="w-full bg-cream rounded-xl px-4 py-3 text-sm text-espresso
                           placeholder:text-espresso/30 outline-none border border-espresso/10
                           focus:border-honey/50 transition-colors font-medium"
              />
            </div>
            <div>
              <label className="label-xs mb-2 block">Phone (optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-cream rounded-xl px-4 py-3 text-sm text-espresso
                           placeholder:text-espresso/30 outline-none border border-espresso/10
                           focus:border-honey/50 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* ── Payment Method ───────────────────────────────── */}
        <div className="mx-5 mb-5">
          <h3 className="font-serif text-espresso font-semibold text-base mb-3 px-1">
            Payment
          </h3>

          {/* Method toggle */}
          <div className="flex gap-2 mb-4">
            {[
              { id: 'apple-pay' as const, label: 'Apple Pay', Icon: Smartphone },
              { id: 'card' as const, label: 'Card', Icon: CreditCard },
            ].map(({ id, label, Icon }) => (
              <motion.button
                key={id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPayMethod(id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl
                           text-sm font-semibold transition-all border
                           ${payMethod === id
                             ? 'bg-espresso text-cream border-espresso shadow-warm-sm'
                             : 'bg-white/70 text-espresso/60 border-espresso/12'
                           }`}
              >
                <Icon size={16} strokeWidth={2} />
                {label}
              </motion.button>
            ))}
          </div>

          {/* Payment input */}
          <AnimatePresence mode="wait">
            {payMethod === 'apple-pay' ? (
              <motion.div
                key="apple"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-black rounded-3xl p-5 flex items-center justify-center
                           gap-3 shadow-warm-lg cursor-pointer active:scale-[0.98]
                           transition-transform"
                onClick={handlePlaceOrder}
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
                  <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09z"/>
                  <path d="M15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.56-1.701z"/>
                </svg>
                <span className="text-white font-semibold text-lg">Pay with Apple Pay</span>
              </motion.div>
            ) : (
              <motion.div
                key="card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white/80 rounded-3xl p-5 shadow-warm-sm space-y-3"
              >
                <div>
                  <label className="label-xs mb-2 block">Card Number</label>
                  <input
                    value={cardNum}
                    onChange={e => setCardNum(formatCard(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    inputMode="numeric"
                    className="w-full bg-cream rounded-xl px-4 py-3 text-sm text-espresso
                               placeholder:text-espresso/30 outline-none border border-espresso/10
                               focus:border-honey/50 transition-colors tracking-widest"
                  />
                </div>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="label-xs mb-2 block">Expiry</label>
                    <input
                      value={cardExpiry}
                      onChange={e => setCardExpiry(formatExpiry(e.target.value))}
                      placeholder="MM/YY"
                      inputMode="numeric"
                      className="w-full bg-cream rounded-xl px-4 py-3 text-sm text-espresso
                                 placeholder:text-espresso/30 outline-none border border-espresso/10
                                 focus:border-honey/50 transition-colors"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="label-xs mb-2 block">CVV</label>
                    <input
                      value={cardCvv}
                      onChange={e => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="123"
                      inputMode="numeric"
                      type="password"
                      className="w-full bg-cream rounded-xl px-4 py-3 text-sm text-espresso
                                 placeholder:text-espresso/30 outline-none border border-espresso/10
                                 focus:border-honey/50 transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Security note */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Lock size={12} className="text-espresso/30" />
          <p className="text-espresso/30 text-[11px]">Payments are encrypted and secure</p>
        </div>
      </div>

      {/* ── Sticky CTA ───────────────────────────────────────── */}
      {payMethod === 'card' && (
        <div className="absolute bottom-0 left-0 right-0 pb-safe bg-cream/95 backdrop-blur-xl
                        border-t border-espresso/8 px-5 pt-4 pb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-espresso/50 text-sm">Total</span>
            <span className="font-serif text-espresso text-xl font-bold">{formatCurrency(total)}</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handlePlaceOrder}
            disabled={!canSubmit}
            className={`w-full btn-primary text-base transition-opacity
                       ${!canSubmit ? 'opacity-40' : ''}`}
          >
            Place Order · {formatCurrency(total)}
          </motion.button>
        </div>
      )}
    </div>
  )
}
