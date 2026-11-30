'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useMotionPreferences } from '@/experience/motion/motion-provider'

// About page only: Pinterest-style masonry gallery replacing the single
// hero image under the intro paragraph. Varied aspect ratios keep each
// photo's natural proportions; CSS columns give the staggered flow.
const IMAGES = [
  { src: 'photo-1512917774080-9991f1c4c750', w: 900, h: 675 }, // luxury house, landscape
  { src: 'photo-1600607687920-4e2a09cf159d', w: 900, h: 1200 }, // living room, portrait
  { src: 'photo-1600585154340-be6161a56a0c', w: 900, h: 900 }, // modern house, square
  { src: 'photo-1649083048198-f57bd8fb7a3b', w: 900, h: 1125 }, // interior, portrait
  { src: 'photo-1600047509807-ba8f99d2cdde', w: 900, h: 620 }, // house exterior, wide
  { src: 'photo-1648475235600-7bd9573358b4', w: 900, h: 900 }, // interior detail, square
  { src: 'photo-1515263487990-61b07816b324', w: 900, h: 1200 }, // apartment building, portrait
  { src: 'photo-1600566753086-00f18fb6b3ea', w: 900, h: 675 }, // modern interior, landscape
  { src: 'photo-1649083047855-203d8363d893', w: 900, h: 1125 }, // bedroom, portrait
  { src: 'photo-1545324418-cc1a3fa10c00', w: 900, h: 620 }, // residential building, wide
]

export function AboutGallery({ caption, imageAlt }: { caption: string; imageAlt: string }) {
  const { reducedMotion } = useMotionPreferences()
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <div className="mt-16">
      <div className="columns-2 gap-5 md:columns-3 xl:columns-4">
        {IMAGES.map((img, index) => (
          <motion.div
            key={img.src}
            className="mb-5 break-inside-avoid"
            initial={reducedMotion ? false : { opacity: 0, y: 34, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 110, damping: 16, mass: 0.9, delay: index * 0.06 }}
          >
            <motion.figure
              className="group relative overflow-hidden rounded-panel"
              style={{ zIndex: hovered === index ? 30 : 1 }}
              onHoverStart={() => setHovered(index)}
              onHoverEnd={() => setHovered(null)}
              whileHover={
                reducedMotion
                  ? undefined
                  : { scale: 1.045, boxShadow: '0 28px 56px -18px rgba(23, 18, 10, 0.38)' }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              <Image
                src={`https://images.unsplash.com/${img.src}?auto=format&fit=crop&w=900&q=85`}
                alt={index === 0 ? imageAlt : ''}
                width={img.w}
                height={img.h}
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="h-auto w-full object-cover transition duration-700 group-hover:scale-[1.06]"
              />
            </motion.figure>
          </motion.div>
        ))}
      </div>
      <p className="mt-8 font-display text-2xl leading-tight text-ink sm:text-3xl">{caption}</p>
    </div>
  )
}
