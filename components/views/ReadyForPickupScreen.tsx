'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'

const CONFETTI_ITEMS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  color: ['#C89B5B', '#C97C5D', '#A8B29A', '#F4EBDD', '#4B3425'][Math.floor(Math.random() * 5)],
  size: 6 + Math.random() * 8,
  delay: Math.random() * 1.5,
  duration: 2.5 + Math.random() * 2,
  rotate: Math.random() * 720 - 360,
  shape: Math.random() > 0.5 ? 'circle' : 'rect',
}))

export default function ReadyForPickupScreen() {
  const currentOrder = useStore(s => s.currentOrder)
  const navigate = useStore(s => s.navigate)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 200)
    return () => clearTimeout(t)
  }, [])

  if (!currentOrder) return null

  return (
    <div className="w-full h-full flex flex-col items-center justify-center overflow-hidden relative">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #3D2B1F 0%, #5C3D2A 30%, #C89B5B 80%, #DEB87A 100%)',
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 rounded-full bg-honey/25 blur-3xl" />
      </div>

      {/* Confetti */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {CONFETTI_ITEMS.map(c => (
          <motion.div
            key={c.id}
            className="absolute"
            style={{
              left: `${c.x}%`,
              top: '-20px',
              width: c.size,
              height: c.shape === 'rect' ? c.size * 0.5 : c.size,
              backgroundColor: c.color,
              borderRadius: c.shape === 'circle' ? '50%' : 2,
            }}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{
              y: '110vh',
              opacity: [1, 1, 0],
              rotate: c.rotate,
            }}
            transition={{
              duration: c.duration,
              delay: c.delay,
              ease: 'easeIn',
              repeat: Infinity,
              repeatDelay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 250, damping: 20 }}
            className="relative z-10 flex flex-col items-center text-center px-8"
          >
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-8"
            >
              <div className="w-28 h-28 rounded-full bg-cream/15 backdrop-blur-sm
                              flex items-center justify-center border-2 border-cream/25
                              shadow-warm-xl">
                <span className="text-5xl">☕</span>
              </div>
            </motion.div>

            {/* Ready text */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-cream/60 text-sm uppercase tracking-[0.35em] font-medium mb-2">
                Your order is
              </p>
              <h1 className="font-serif text-cream text-5xl font-bold leading-tight mb-1">
                Ready!
              </h1>
              <div className="flex items-center gap-3 justify-center mt-2 mb-8">
                <div className="h-px w-12 bg-cream/30" />
                <span className="text-cream/50 text-xs uppercase tracking-[0.3em]">Pick up at the counter</span>
                <div className="h-px w-12 bg-cream/30" />
              </div>
            </motion.div>

            {/* Order number card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-cream/15 backdrop-blur-md rounded-3xl px-10 py-6
                         border border-cream/25 shadow-warm-xl mb-6"
            >
              <p className="text-cream/50 text-xs uppercase tracking-widest mb-2">Order Number</p>
              <p className="font-serif text-cream text-7xl font-bold tracking-wider">
                {currentOrder.orderNumber}
              </p>
              <div className="h-px bg-cream/20 my-3" />
              <p className="text-cream text-base font-semibold">{currentOrder.pickupName}</p>
            </motion.div>

            {/* Items preview */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mb-10"
            >
              <div className="flex gap-2 flex-wrap justify-center">
                {currentOrder.items.slice(0, 3).map(ci => (
                  <div
                    key={ci.cartId}
                    className="bg-cream/10 backdrop-blur-sm rounded-full px-3 py-1.5
                               border border-cream/20"
                  >
                    <span className="text-cream/80 text-xs font-medium">
                      {ci.quantity > 1 && `${ci.quantity}× `}{ci.item.name}
                    </span>
                  </div>
                ))}
                {currentOrder.items.length > 3 && (
                  <div className="bg-cream/10 rounded-full px-3 py-1.5 border border-cream/20">
                    <span className="text-cream/60 text-xs">+{currentOrder.items.length - 3} more</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-cream/40 text-sm font-light italic mb-10"
            >
              "Made with intention, for you."
            </motion.p>

            {/* Done button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('home')}
              className="bg-cream text-espresso font-bold px-10 py-4 rounded-2xl
                         shadow-warm-lg text-sm tracking-wide"
            >
              Back to Home
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
