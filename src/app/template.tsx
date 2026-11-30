'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { motionConfig } from '@/experience/motion/motion.config'
import { useMotionPreferences } from '@/experience/motion/motion-provider'

// Cinematic page transition: every route change crossfades in with a
// subtle rise. The header and footer live in the root layout, outside this
// template, so they stay perfectly still while the page scene changes.
export default function Template({ children }: { children: ReactNode }) {
  const { reducedMotion } = useMotionPreferences()
  if (reducedMotion) return <>{children}</>
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: motionConfig.easings.slowSettle }}
    >
      {children}
    </motion.div>
  )
}
