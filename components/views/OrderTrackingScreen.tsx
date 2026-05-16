'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Circle, Clock, MapPin, ChevronRight } from 'lucide-react'
import { useStore, OrderStatus } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'

type Step = { status: OrderStatus; label: string; sublabel: string; icon: string }

const STEPS: Step[] = [
  { status: 'received',  label: 'Order Received',     sublabel: 'We got your order!',     icon: '✓' },
  { status: 'preparing', label: 'Preparing',           sublabel: 'Kitchen is on it',       icon: '☕' },
  { status: 'ready',     label: 'Ready for Pickup',    sublabel: 'Come grab your order!',  icon: '✦' },
  { status: 'completed', label: 'Completed',           sublabel: 'Enjoy!',                 icon: '♡' },
]

const STATUS_ORDER: OrderStatus[] = ['received', 'preparing', 'ready', 'completed']

function getStepIndex(status: OrderStatus): number {
  return STATUS_ORDER.indexOf(status)
}

export default function OrderTrackingScreen() {
  const currentOrder = useStore(s => s.currentOrder)
  const advanceOrderStatus = useStore(s => s.advanceOrderStatus)
  const navigate = useStore(s => s.navigate)

  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!currentOrder) return

    // Auto-simulate order progression
    const timings: Record<OrderStatus, number> = {
      received:  4000,
      preparing: 8000,
      ready:     3000,
      completed: 0,
    }

    const advance = () => {
      const current = useStore.getState().currentOrder
      if (!current || current.status === 'completed') return

      if (current.status === 'ready') {
        navigate('ready-pickup')
        return
      }

      advanceOrderStatus(current.id)
    }

    const delay = timings[currentOrder.status]
    if (delay === 0) return
    const t = setTimeout(advance, delay)
    return () => clearTimeout(t)
  }, [currentOrder?.status])

  // Elapsed time counter
  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 60000)
    return () => clearInterval(t)
  }, [])

  if (!currentOrder) {
    return (
      <div className="w-full h-full bg-cream flex items-center justify-center">
        <p className="text-espresso/40">No active order</p>
      </div>
    )
  }

  const currentIndex = getStepIndex(currentOrder.status)

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(175deg, #2A1A0F 0%, #4B3425 40%, #F4EBDD 100%)' }}
    >
      {/* Header */}
      <div className="pt-safe px-5 pt-8 pb-4 flex items-start justify-between">
        <div>
          <p className="text-cream/50 text-xs uppercase tracking-widest font-medium">Order</p>
          <h1 className="font-serif text-cream text-4xl font-bold mt-0.5">
            #{currentOrder.orderNumber}
          </h1>
          <p className="text-cream/60 text-sm mt-1">
            Name: <span className="text-cream font-semibold">{currentOrder.pickupName}</span>
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1.5 bg-honey/20 rounded-2xl px-3 py-2 backdrop-blur-sm border border-honey/30">
            <Clock size={13} className="text-honey" />
            <span className="text-honey text-xs font-semibold">
              ~{currentOrder.estimatedMinutes} min
            </span>
          </div>
        </div>
      </div>

      {/* Status tracker */}
      <div className="mx-5 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5 border border-white/10">
          {STEPS.map((step, i) => {
            const stepIndex = STATUS_ORDER.indexOf(step.status)
            const isDone = currentIndex > stepIndex
            const isActive = currentIndex === stepIndex
            const isPending = currentIndex < stepIndex

            return (
              <div key={step.status} className="flex items-start gap-4">
                {/* Connector */}
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={isActive ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm
                               transition-all duration-500
                               ${isDone
                                 ? 'bg-sage text-white'
                                 : isActive
                                 ? 'bg-honey text-white shadow-glow'
                                 : 'bg-white/10 text-white/30'
                               }`}
                  >
                    {isDone ? (
                      <CheckCircle2 size={18} strokeWidth={2.5} />
                    ) : (
                      <span className="text-sm">{step.icon}</span>
                    )}
                  </motion.div>
                  {i < STEPS.length - 1 && (
                    <motion.div
                      className="w-0.5 h-8 mt-1 rounded-full"
                      style={{
                        background: isDone
                          ? '#A8B29A'
                          : isActive
                          ? 'linear-gradient(to bottom, #C89B5B, rgba(255,255,255,0.1))'
                          : 'rgba(255,255,255,0.1)',
                      }}
                    />
                  )}
                </div>

                {/* Text */}
                <div className="flex-1 pb-6 last:pb-0">
                  <p className={`font-semibold text-sm transition-colors
                               ${isDone || isActive ? 'text-white' : 'text-white/30'}`}>
                    {step.label}
                  </p>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 mt-1"
                    >
                      <div className="flex gap-0.5">
                        {[0,1,2].map(d => (
                          <motion.div
                            key={d}
                            className="w-1 h-1 rounded-full bg-honey"
                            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                            transition={{ duration: 1, delay: d * 0.2, repeat: Infinity }}
                          />
                        ))}
                      </div>
                      <span className="text-honey text-xs font-medium">{step.sublabel}</span>
                    </motion.div>
                  )}
                  {isDone && (
                    <p className="text-sage/70 text-xs mt-0.5">{step.sublabel}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Items summary */}
      <div className="mx-5 bg-white/10 backdrop-blur-sm rounded-3xl p-5 border border-white/10 mb-4">
        <h3 className="text-cream/60 text-xs uppercase tracking-widest mb-3">Your Order</h3>
        <div className="space-y-2">
          {currentOrder.items.map(ci => (
            <div key={ci.cartId} className="flex justify-between">
              <span className="text-cream/80 text-sm">
                {ci.quantity}× {ci.item.name}
              </span>
              <span className="text-cream/60 text-sm">{formatCurrency(ci.totalPrice)}</span>
            </div>
          ))}
          <div className="h-px bg-white/10 mt-2 mb-2" />
          <div className="flex justify-between">
            <span className="text-cream text-sm font-semibold">Total</span>
            <span className="text-cream text-sm font-semibold">{formatCurrency(currentOrder.total)}</span>
          </div>
        </div>
      </div>

      {/* Pickup location */}
      <div className="mx-5 flex items-center gap-3 bg-white/8 rounded-2xl px-4 py-3
                      border border-white/10">
        <MapPin size={16} className="text-cream/40 flex-shrink-0" />
        <div>
          <p className="text-cream/60 text-xs">Pickup at</p>
          <p className="text-cream text-sm font-medium">The counter — show your order number</p>
        </div>
      </div>

      {/* Back to home */}
      <div className="flex-1 flex items-end justify-center pb-8">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-cream/40 text-sm"
        >
          Back to home
          <ChevronRight size={14} />
        </motion.button>
      </div>
    </div>
  )
}
