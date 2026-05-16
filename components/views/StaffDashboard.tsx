'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Clock, CheckCircle2, Circle, ArrowRight, X, LayoutGrid, Moon } from 'lucide-react'
import { useStore, Order, OrderStatus } from '@/lib/store'
import { formatCurrency, formatTime } from '@/lib/utils'

type KanbanCol = { status: OrderStatus; label: string; color: string; bg: string }

const COLS: KanbanCol[] = [
  { status: 'received',  label: 'Incoming',   color: 'text-honey',      bg: 'bg-honey/15' },
  { status: 'preparing', label: 'Preparing',  color: 'text-terracotta', bg: 'bg-terracotta/15' },
  { status: 'ready',     label: 'Ready',      color: 'text-sage',       bg: 'bg-sage/15' },
]

const STATUS_NEXT: Partial<Record<OrderStatus, string>> = {
  received:  'Start Preparing',
  preparing: 'Mark Ready',
  ready:     'Complete',
}

export default function StaffDashboard() {
  const navigate = useStore(s => s.navigate)
  const staffOrders = useStore(s => s.staffOrders)
  const advanceOrderStatus = useStore(s => s.advanceOrderStatus)
  const completeOrder = useStore(s => s.completeOrder)
  const [darkMode, setDarkMode] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const getOrders = (status: OrderStatus) =>
    staffOrders.filter(o => o.status === status)

  const handleAdvance = (order: Order) => {
    if (order.status === 'ready') {
      completeOrder(order.id)
    } else {
      advanceOrderStatus(order.id)
    }
    setSelectedOrder(null)
  }

  const bg = darkMode ? 'bg-[#1a1208]' : 'bg-[#F0E8DA]'
  const surface = darkMode ? 'bg-[#2a1f14]' : 'bg-white/80'
  const text = darkMode ? 'text-cream' : 'text-espresso'
  const sub = darkMode ? 'text-cream/50' : 'text-espresso/50'
  const border = darkMode ? 'border-cream/8' : 'border-espresso/8'

  return (
    <div className={`w-full h-full flex flex-col overflow-hidden ${bg} transition-colors duration-300`}>

      {/* ── Top Bar ─────────────────────────────────────────── */}
      <div className={`flex-shrink-0 px-5 pt-safe pb-4 border-b ${border} ${surface}
                       backdrop-blur-xl`}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`font-serif text-2xl font-bold ${text}`}>Kitchen View</h1>
            <p className={`text-xs ${sub} mt-0.5`}>
              {staffOrders.filter(o => o.status !== 'completed').length} active order
              {staffOrders.filter(o => o.status !== 'completed').length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setDarkMode(d => !d)}
              className={`w-10 h-10 rounded-2xl flex items-center justify-center
                         ${darkMode ? 'bg-cream/10 text-cream' : 'bg-espresso/8 text-espresso'}`}
            >
              <Moon size={18} strokeWidth={1.8} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => navigate('home')}
              className={`w-10 h-10 rounded-2xl flex items-center justify-center
                         ${darkMode ? 'bg-cream/10 text-cream' : 'bg-espresso/8 text-espresso'}`}
            >
              <X size={18} strokeWidth={2} />
            </motion.button>
          </div>
        </div>

        {/* Status summary chips */}
        <div className="flex gap-2 mt-3">
          {COLS.map(col => {
            const count = getOrders(col.status).length
            return (
              <div key={col.status}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl ${col.bg}`}>
                {count > 0 && (
                  <motion.div
                    className={`w-1.5 h-1.5 rounded-full ${col.color.replace('text-', 'bg-')}`}
                    animate={{ opacity: col.status === 'received' ? [1, 0.3, 1] : 1 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
                <span className={`text-xs font-semibold ${col.color}`}>
                  {count} {col.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Kanban Board ────────────────────────────────────── */}
      <div className="flex-1 overflow-x-auto scrollbar-hide">
        <div className="flex gap-3 p-4 h-full min-w-full" style={{ minWidth: 700 }}>
          {COLS.map(col => {
            const orders = getOrders(col.status)
            return (
              <div key={col.status} className="flex-1 flex flex-col min-w-[220px]">
                {/* Column header */}
                <div className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-xl ${col.bg}`}>
                  <div className={`w-2 h-2 rounded-full ${col.color.replace('text-','bg-')}`} />
                  <span className={`text-sm font-bold ${col.color}`}>{col.label}</span>
                  <span className={`ml-auto text-xs font-semibold ${col.color} opacity-60`}>
                    {orders.length}
                  </span>
                </div>

                {/* Order cards */}
                <div className="flex-1 overflow-y-auto scrollbar-custom flex flex-col gap-3">
                  <AnimatePresence>
                    {orders.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`flex flex-col items-center justify-center h-24
                                   rounded-2xl border-2 border-dashed ${border}`}
                      >
                        <p className={`text-xs ${sub}`}>No orders here</p>
                      </motion.div>
                    ) : (
                      orders.map(order => (
                        <StaffOrderCard
                          key={order.id}
                          order={order}
                          col={col}
                          surface={surface}
                          text={text}
                          sub={sub}
                          border={border}
                          darkMode={darkMode}
                          onAdvance={() => handleAdvance(order)}
                          onSelect={() => setSelectedOrder(order)}
                        />
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Order Detail Modal ───────────────────────────────── */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50
                       flex items-end justify-center"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 35 }}
              onClick={e => e.stopPropagation()}
              className={`w-full max-h-[75%] rounded-t-3xl ${surface} overflow-hidden`}
            >
              <div className="p-5">
                <div className="w-10 h-1 bg-espresso/20 rounded-full mx-auto mb-4" />
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className={`font-serif text-2xl font-bold ${text}`}>
                      #{selectedOrder.orderNumber}
                    </h2>
                    <p className={`${sub} text-sm mt-0.5`}>{selectedOrder.pickupName}</p>
                  </div>
                  <button onClick={() => setSelectedOrder(null)}>
                    <X size={20} className={sub} />
                  </button>
                </div>

                <div className="overflow-y-auto max-h-48 mb-5 space-y-2">
                  {selectedOrder.items.map(ci => (
                    <div key={ci.cartId} className={`p-3 rounded-2xl ${darkMode ? 'bg-white/5' : 'bg-espresso/5'}`}>
                      <div className="flex justify-between mb-1">
                        <span className={`font-semibold text-sm ${text}`}>
                          {ci.quantity}× {ci.item.name}
                        </span>
                        <span className={`text-sm ${sub}`}>{formatCurrency(ci.totalPrice)}</span>
                      </div>
                      {/* Modifier details */}
                      {Object.entries(ci.modifiers).map(([key, val]) => {
                        const display = Array.isArray(val) ? val.join(', ') : val
                        if (!display) return null
                        return (
                          <p key={key} className={`text-xs ${sub} leading-relaxed`}>
                            {key}: {display}
                          </p>
                        )
                      })}
                      {ci.note && (
                        <p className="text-xs text-honey mt-1 italic">Note: {ci.note}</p>
                      )}
                    </div>
                  ))}
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleAdvance(selectedOrder)}
                  className={`w-full py-4 rounded-2xl font-bold text-sm flex items-center
                             justify-center gap-2 text-white
                             ${selectedOrder.status === 'received'
                               ? 'bg-terracotta'
                               : selectedOrder.status === 'preparing'
                               ? 'bg-honey'
                               : 'bg-sage'
                             }`}
                >
                  {STATUS_NEXT[selectedOrder.status]}
                  <ArrowRight size={16} strokeWidth={2.5} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function StaffOrderCard({
  order, col, surface, text, sub, border, darkMode, onAdvance, onSelect
}: {
  order: Order
  col: KanbanCol
  surface: string
  text: string
  sub: string
  border: string
  darkMode: boolean
  onAdvance: () => void
  onSelect: () => void
}) {
  const age = Math.round((Date.now() - new Date(order.placedAt).getTime()) / 60000)
  const isUrgent = age > 8

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      className={`${surface} rounded-2xl p-4 border ${border} shadow-warm-sm
                 ${isUrgent ? 'border-l-4 border-l-terracotta' : ''}`}
      onClick={onSelect}
    >
      {/* Order header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className={`font-bold text-xl ${text}`}>#{order.orderNumber}</span>
            {isUrgent && (
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-[9px] bg-terracotta text-white px-1.5 py-0.5 rounded-full font-bold uppercase"
              >
                Urgent
              </motion.span>
            )}
          </div>
          <p className={`text-sm ${sub} mt-0.5`}>{order.pickupName}</p>
        </div>
        <div className={`flex items-center gap-1 text-xs ${sub}`}>
          <Clock size={11} />
          <span>{age}m</span>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-1.5 mb-4">
        {order.items.map(ci => (
          <div key={ci.cartId} className="flex items-start gap-2">
            <Circle size={5} className={`${col.color} flex-shrink-0 mt-1.5`} fill="currentColor" />
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${text} leading-snug`}>
                {ci.quantity > 1 && <span className={`${col.color} font-bold`}>{ci.quantity}× </span>}
                {ci.item.name}
              </p>
              {/* Key modifiers only */}
              {['milk', 'size', 'temp'].map(key => {
                const val = ci.modifiers[key]
                if (!val || (Array.isArray(val) && val.length === 0)) return null
                return (
                  <p key={key} className={`text-xs ${sub}`}>
                    {Array.isArray(val) ? val.join(', ') : val}
                  </p>
                )
              })}
              {ci.note && <p className="text-xs text-honey italic">"{ci.note}"</p>}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={e => { e.stopPropagation(); onAdvance() }}
        className={`w-full py-2.5 rounded-xl text-xs font-bold text-white flex items-center
                   justify-center gap-1.5 transition-all
                   ${col.status === 'received'
                     ? 'bg-terracotta'
                     : col.status === 'preparing'
                     ? 'bg-honey'
                     : 'bg-sage'
                   }`}
      >
        {STATUS_NEXT[col.status]}
        <ArrowRight size={13} strokeWidth={2.5} />
      </motion.button>
    </motion.div>
  )
}
