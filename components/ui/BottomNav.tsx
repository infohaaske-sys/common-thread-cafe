'use client'
import { motion } from 'framer-motion'
import { useStore, cartCount, AppView } from '@/lib/store'
import { Home, UtensilsCrossed, ShoppingBag, User, LayoutGrid } from 'lucide-react'
import { cn } from '@/lib/utils'

type NavItem = { id: AppView; label: string; Icon: React.ElementType }

const NAV_ITEMS: NavItem[] = [
  { id: 'home',   label: 'Home',  Icon: Home },
  { id: 'menu',   label: 'Menu',  Icon: LayoutGrid },
  { id: 'cart',   label: 'Bag',   Icon: ShoppingBag },
  { id: 'profile',label: 'You',   Icon: User },
]

export default function BottomNav() {
  const navigate = useStore(s => s.navigate)
  const currentView = useStore(s => s.currentView)
  const count = useStore(cartCount)

  const HIDDEN_VIEWS: AppView[] = ['splash', 'checkout', 'order-tracking', 'ready-pickup', 'staff']
  if (HIDDEN_VIEWS.includes(currentView)) return null

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
      className="absolute bottom-0 left-0 right-0 z-50 pb-safe"
    >
      <div className="glass border-t border-espresso/8 px-2 pt-2 pb-1">
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = currentView === id
            const showBadge = id === 'cart' && count > 0
            return (
              <motion.button
                key={id}
                onClick={() => navigate(id)}
                className="flex flex-col items-center gap-1 px-4 py-2 relative select-none"
                whileTap={{ scale: 0.88 }}
              >
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: isActive ? 1 : 0.95,
                      y: isActive ? -2 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    <Icon
                      size={22}
                      strokeWidth={isActive ? 2.2 : 1.7}
                      className={cn(
                        'transition-colors duration-200',
                        isActive ? 'text-espresso' : 'text-espresso/35'
                      )}
                    />
                  </motion.div>

                  {showBadge && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-2 w-4 h-4 bg-terracotta rounded-full
                                 flex items-center justify-center"
                    >
                      <span className="text-white text-[9px] font-bold leading-none">{count}</span>
                    </motion.div>
                  )}
                </div>

                <span className={cn(
                  'text-[10px] font-medium transition-colors duration-200 tracking-wide',
                  isActive ? 'text-espresso' : 'text-espresso/35'
                )}>
                  {label}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-espresso"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
