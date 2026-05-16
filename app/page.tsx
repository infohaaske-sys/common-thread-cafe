'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore, AppView } from '@/lib/store'
import BottomNav from '@/components/ui/BottomNav'
import SplashScreen from '@/components/views/SplashScreen'
import HomeScreen from '@/components/views/HomeScreen'
import MenuScreen from '@/components/views/MenuScreen'
import ItemDetailScreen from '@/components/views/ItemDetailScreen'
import CartScreen from '@/components/views/CartScreen'
import CheckoutScreen from '@/components/views/CheckoutScreen'
import OrderTrackingScreen from '@/components/views/OrderTrackingScreen'
import ReadyForPickupScreen from '@/components/views/ReadyForPickupScreen'
import StaffDashboard from '@/components/views/StaffDashboard'
import RetailScreen from '@/components/views/RetailScreen'
import ProfileScreen from '@/components/views/ProfileScreen'

type TransitionDirection = 'forward' | 'back' | 'up' | 'none'

function getTransition(view: AppView): { variants: any; direction: TransitionDirection } {
  const slideUp: AppView[] = ['item-detail', 'checkout', 'ready-pickup']
  const slideNone: AppView[] = ['splash']
  const slideBack: AppView[] = ['home']

  if (slideNone.includes(view)) return { variants: fadeVariants, direction: 'none' }
  if (slideUp.includes(view)) return { variants: slideUpVariants, direction: 'up' }
  if (slideBack.includes(view)) return { variants: slideVariants, direction: 'back' }
  return { variants: slideVariants, direction: 'forward' }
}

const fadeVariants = {
  initial:  { opacity: 0 },
  animate:  { opacity: 1 },
  exit:     { opacity: 0 },
}

const slideVariants = {
  initial:  { opacity: 0, x: 32 },
  animate:  { opacity: 1, x: 0 },
  exit:     { opacity: 0, x: -24 },
}

const slideUpVariants = {
  initial:  { opacity: 0, y: 60 },
  animate:  { opacity: 1, y: 0 },
  exit:     { opacity: 0, y: 40 },
}

const SPRING = { type: 'spring', stiffness: 380, damping: 36 }
const EASE   = { duration: 0.28, ease: [0.16, 1, 0.3, 1] }

function ViewRenderer({ view }: { view: AppView }) {
  switch (view) {
    case 'splash':         return <SplashScreen />
    case 'home':           return <HomeScreen />
    case 'menu':           return <MenuScreen />
    case 'item-detail':    return <ItemDetailScreen />
    case 'cart':           return <CartScreen />
    case 'checkout':       return <CheckoutScreen />
    case 'order-tracking': return <OrderTrackingScreen />
    case 'ready-pickup':   return <ReadyForPickupScreen />
    case 'staff':          return <StaffDashboard />
    case 'retail':         return <RetailScreen />
    case 'profile':        return <ProfileScreen />
    default:               return <HomeScreen />
  }
}

export default function App() {
  const currentView = useStore(s => s.currentView)
  const { variants } = getTransition(currentView)

  return (
    <div className="w-full h-full relative overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentView}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={currentView === 'splash' ? EASE : SPRING}
          className="absolute inset-0"
        >
          <ViewRenderer view={currentView} />
        </motion.div>
      </AnimatePresence>

      {/* Bottom navigation — shown on most views */}
      <BottomNav />
    </div>
  )
}
