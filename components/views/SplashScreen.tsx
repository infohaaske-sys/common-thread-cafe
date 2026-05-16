'use client'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'

const PARTICLES = [
  { id:0,  x:12,  y:18,  size:3.2, delay:0,    duration:5.5 },
  { id:1,  x:74,  y:8,   size:2.4, delay:0.8,  duration:7.2 },
  { id:2,  x:38,  y:62,  size:4.1, delay:1.5,  duration:6.0 },
  { id:3,  x:86,  y:45,  size:2.8, delay:0.3,  duration:8.1 },
  { id:4,  x:22,  y:81,  size:3.6, delay:2.1,  duration:5.8 },
  { id:5,  x:55,  y:30,  size:2.2, delay:1.1,  duration:9.0 },
  { id:6,  x:91,  y:72,  size:4.8, delay:0.6,  duration:6.5 },
  { id:7,  x:7,   y:55,  size:3.0, delay:2.4,  duration:7.8 },
  { id:8,  x:47,  y:90,  size:2.6, delay:1.8,  duration:5.2 },
  { id:9,  x:63,  y:14,  size:3.8, delay:0.4,  duration:8.4 },
  { id:10, x:30,  y:38,  size:2.0, delay:2.8,  duration:6.9 },
  { id:11, x:80,  y:25,  size:4.4, delay:1.3,  duration:7.1 },
]

export default function SplashScreen() {
  const navigate = useStore(s => s.navigate)

  useEffect(() => {
    const t = setTimeout(() => navigate('home'), 2800)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none"
      onClick={() => navigate('home')}
      style={{
        background: 'linear-gradient(160deg, #2A1A0F 0%, #4B3425 35%, #6B4A35 65%, #8B6245 100%)',
      }}
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Warm glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full
                      bg-honey/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full
                      bg-terracotta/12 blur-2xl pointer-events-none" />

      {/* Floating particles */}
      {PARTICLES.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-honey/30 pointer-events-none"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo mark */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-8"
        >
          <div className="relative w-20 h-20">
            {/* Outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-honey/30"
            />
            {/* Inner ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 rounded-full border border-cream/20"
            />
            {/* Center mark */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-cream/15 backdrop-blur-sm
                              flex items-center justify-center border border-cream/25">
                <span className="text-cream text-xl font-serif font-bold">D</span>
              </div>
            </div>
            {/* Dots */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-honey/50"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${angle}deg) translateX(36px) translateY(-50%)`,
                }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
              />
            ))}
          </div>
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h1
            className="text-cream font-serif text-3xl font-light text-center leading-snug"
            style={{ letterSpacing: '0.12em' }}
          >
            Common Thread
          </h1>
          <div className="flex items-center gap-3 mt-3 justify-center">
            <div className="h-px w-10 bg-honey/40" />
            <p className="text-cream/50 text-[10px] uppercase tracking-[0.4em] font-light">
              Café & Boutique
            </p>
            <div className="h-px w-10 bg-honey/40" />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-cream/35 text-xs mt-8 tracking-widest uppercase font-light"
        >
          Curated with intention
        </motion.p>
      </div>

      {/* Bottom indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-16 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-5 h-8 rounded-full border border-cream/25 flex items-start
                          justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-cream/50" />
          </div>
        </motion.div>
        <p className="text-cream/25 text-[9px] uppercase tracking-[0.3em]">Tap to begin</p>
      </motion.div>

      {/* Loading bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-honey/60"
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: 2.6, ease: 'linear' }}
      />
    </div>
  )
}
