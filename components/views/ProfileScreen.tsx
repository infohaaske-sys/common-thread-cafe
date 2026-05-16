'use client'
import { motion } from 'framer-motion'
import { ChevronRight, Clock, Heart, Star, Settings, LayoutDashboard, LogOut } from 'lucide-react'
import { useStore } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'

const MENU_LINKS = [
  { icon: Clock,           label: 'Order History',    sub: 'Past orders & receipts' },
  { icon: Heart,           label: 'Saved Items',      sub: 'Your favorites' },
  { icon: Star,            label: 'Loyalty Points',   sub: '420 pts → next reward at 500' },
  { icon: Settings,        label: 'Preferences',      sub: 'Notifications, diet, etc.' },
]

export default function ProfileScreen() {
  const navigate = useStore(s => s.navigate)
  const orderHistory = useStore(s => s.orderHistory)
  const currentOrder = useStore(s => s.currentOrder)

  const totalSpent = orderHistory.reduce((sum, o) => sum + o.total, 0)

  return (
    <div className="w-full h-full bg-cream flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-nav">

        {/* ── Profile hero ─────────────────────────────────── */}
        <div
          className="relative px-5 pb-8 pt-safe"
          style={{
            background: 'linear-gradient(175deg, #2A1A0F 0%, #4B3425 60%, #F4EBDD 100%)',
          }}
        >
          <div className="pt-8 flex items-end gap-4">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-3xl bg-cream/15 border-2 border-cream/25
                            flex items-center justify-center shadow-warm-lg">
              <span className="font-serif text-cream text-3xl font-bold">G</span>
            </div>
            <div className="pb-1">
              <p className="text-cream/50 text-xs uppercase tracking-widest mb-0.5">Welcome back</p>
              <h1 className="font-serif text-cream text-2xl font-semibold">Guest</h1>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-honey" />
                <span className="text-honey text-xs font-medium">Common Thread Member</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats ────────────────────────────────────────── */}
        <div className="px-5 -mt-4 mb-6">
          <div className="bg-white/90 rounded-3xl p-4 shadow-warm grid grid-cols-3 divide-x divide-espresso/8">
            {[
              { label: 'Orders', value: orderHistory.length },
              { label: 'Spent', value: formatCurrency(totalSpent) },
              { label: 'Points', value: '420' },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col items-center py-1">
                <span className="font-bold text-espresso text-lg">{stat.value}</span>
                <span className="text-espresso/40 text-[10px] uppercase tracking-wider mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Active Order ─────────────────────────────────── */}
        {currentOrder && currentOrder.status !== 'completed' && (
          <div className="mx-5 mb-6">
            <h3 className="label-xs px-1 mb-3">Active Order</h3>
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('order-tracking')}
              className="bg-espresso rounded-3xl p-5 shadow-warm-lg cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-cream/60 text-xs">Order #{currentOrder.orderNumber}</p>
                  <p className="font-serif text-cream text-lg font-semibold mt-0.5 capitalize">
                    {currentOrder.status.replace('-', ' ')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-2.5 h-2.5 rounded-full bg-honey"
                  />
                  <ChevronRight size={18} strokeWidth={2} className="text-cream/50" />
                </div>
              </div>
              <div className="flex gap-1 flex-wrap">
                {currentOrder.items.slice(0, 3).map(ci => (
                  <span key={ci.cartId}
                    className="text-[10px] bg-cream/10 text-cream/70 px-2.5 py-1 rounded-full">
                    {ci.item.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* ── Order History ─────────────────────────────────── */}
        {orderHistory.length > 0 && (
          <div className="mx-5 mb-6">
            <h3 className="label-xs px-1 mb-3">Recent Orders</h3>
            <div className="space-y-2">
              {orderHistory.slice(0, 3).map(order => (
                <motion.div
                  key={order.id}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/80 rounded-2xl p-4 shadow-warm-sm flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-espresso/8 rounded-xl flex items-center justify-center">
                    <span className="font-bold text-espresso text-sm">#{order.orderNumber}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-espresso text-sm">
                      {order.items.length} item{order.items.length > 1 ? 's' : ''}
                    </p>
                    <p className="text-espresso/40 text-xs mt-0.5">
                      {formatCurrency(order.total)} · {new Date(order.placedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="text-honey text-xs font-semibold"
                  >
                    Reorder
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ── Menu Links ────────────────────────────────────── */}
        <div className="mx-5 mb-6">
          <h3 className="label-xs px-1 mb-3">Account</h3>
          <div className="bg-white/80 rounded-3xl shadow-warm-sm overflow-hidden">
            {MENU_LINKS.map(({ icon: Icon, label, sub }, i) => (
              <motion.button
                key={label}
                whileTap={{ backgroundColor: 'rgba(75,52,37,0.04)' }}
                className={`w-full flex items-center gap-4 px-5 py-4 text-left
                           ${i > 0 ? 'border-t border-espresso/6' : ''}`}
              >
                <div className="w-9 h-9 bg-espresso/8 rounded-xl flex items-center justify-center">
                  <Icon size={16} strokeWidth={1.8} className="text-espresso" />
                </div>
                <div className="flex-1">
                  <p className="text-espresso font-medium text-sm">{label}</p>
                  <p className="text-espresso/40 text-xs mt-0.5">{sub}</p>
                </div>
                <ChevronRight size={15} strokeWidth={2} className="text-espresso/30" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* ── Staff view link ──────────────────────────────── */}
        <div className="mx-5 mb-6">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('staff')}
            className="w-full flex items-center gap-4 bg-espresso rounded-3xl px-5 py-4
                       shadow-warm text-left"
          >
            <div className="w-9 h-9 bg-cream/10 rounded-xl flex items-center justify-center">
              <LayoutDashboard size={16} strokeWidth={1.8} className="text-cream" />
            </div>
            <div className="flex-1">
              <p className="text-cream font-semibold text-sm">Staff / Kitchen View</p>
              <p className="text-cream/40 text-xs mt-0.5">Manage incoming orders</p>
            </div>
            <ChevronRight size={15} strokeWidth={2} className="text-cream/40" />
          </motion.button>
        </div>

        {/* ── Dia branding footer ──────────────────────────── */}
        <div className="px-5 text-center pb-4">
          <div className="flex items-center gap-3 justify-center mb-2">
            <div className="h-px flex-1 bg-espresso/8" />
            <span className="font-serif text-espresso/30 text-sm italic">Common Thread</span>
            <div className="h-px flex-1 bg-espresso/8" />
          </div>
          <p className="text-espresso/20 text-[10px] uppercase tracking-widest">
            Café & Boutique · Est. 2024
          </p>

        </div>

      </div>
    </div>
  )
}
