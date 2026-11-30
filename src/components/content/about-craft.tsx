'use client'

import Image from 'next/image'
import {
  Blocks,
  ClipboardCheck,
  DraftingCompass,
  FlaskConical,
  PaintRoller,
  PencilRuler,
} from 'lucide-react'
import { useLocale } from '@/i18n/locale-provider'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { cn } from '@/lib/utils'

// About page enrichment (owner's brief, 2026-11-30): eight full-width
// edge-to-edge split cards (text 50% / image 50%, alternating), a six-step
// process timeline, and a full-bleed commitment quote band. Existing page
// sections are untouched; this block sits between them.
const CRAFT: Array<{ img: string; key: number; blend?: boolean }> = [
  { key: 1, img: 'photo-1541888946425-d81bb19240f5' },
  { key: 2, img: 'photo-1518005020951-eccb494ad742', blend: true },
  { key: 3, img: 'photo-1503387762-592deb58ef4e', blend: true },
  { key: 4, img: 'photo-1486718448742-163732cd1544', blend: true },
  { key: 5, img: 'photo-1504307651254-35680f356dfd' },
  { key: 6, img: 'photo-1493397212122-2b85dda8106b', blend: true },
  { key: 7, img: 'photo-1564013799919-ab600027ffc6' },
  { key: 8, img: 'photo-1454165804606-c3d57bc86b40' },
]

const STEPS = [
  { icon: FlaskConical, key: 1 },
  { icon: DraftingCompass, key: 2 },
  { icon: Blocks, key: 3 },
  { icon: PencilRuler, key: 4 },
  { icon: PaintRoller, key: 5 },
  { icon: ClipboardCheck, key: 6 },
] as const

const bnDigits = (value: string) => value.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]!)

export function AboutCraft() {
  const { t, locale } = useLocale()
  const num = (n: number) => {
    const s = String(n).padStart(2, '0')
    return locale === 'bn' ? bnDigits(s) : s
  }
  return (
    <>
      <div>
        {CRAFT.map((section, index) => {
          const imageLeft = index % 2 === 1
          return (
            <article
              key={section.key}
              className="grid border-t border-line first:border-t-0 lg:grid-cols-2"
            >
              <Reveal
                className={cn(
                  'order-1 flex items-center justify-center bg-paper p-8 sm:p-12 lg:p-16',
                  imageLeft ? 'lg:order-1' : 'lg:order-2',
                )}
              >
                {section.blend ? (
                  <div className="relative aspect-[4/3] w-full max-w-[500px]">
                    <Image
                      src={`https://images.unsplash.com/${section.img}?auto=format&fit=crop&w=1400&q=85`}
                      alt={t(`about.craft${section.key}Title` as never)}
                      fill
                      sizes="(max-width: 1024px) 90vw, 500px"
                      className="object-cover [mask-image:radial-gradient(ellipse_92%_92%_at_50%_50%,black_62%,transparent_98%)]"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] w-full max-w-[500px] overflow-hidden rounded-[2rem]">
                    <Image
                      src={`https://images.unsplash.com/${section.img}?auto=format&fit=crop&w=1400&q=85`}
                      alt={t(`about.craft${section.key}Title` as never)}
                      fill
                      sizes="(max-width: 1024px) 90vw, 500px"
                      className="object-cover"
                    />
                  </div>
                )}
              </Reveal>
              <div
                className={cn(
                  'order-2 flex items-center bg-paper',
                  imageLeft ? 'lg:order-2' : 'lg:order-1',
                )}
              >
                <Reveal className="px-6 py-14 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
                  <p className="eyebrow">
                    {num(index + 1)} · {t(`about.craft${section.key}Kicker` as never)}
                  </p>
                  <h2 className="display-type mt-4 text-4xl leading-tight sm:text-5xl">
                    {t(`about.craft${section.key}Title` as never)}
                  </h2>
                  <p className="mt-6 max-w-xl text-base leading-8 text-ink/65">
                    {t(`about.craft${section.key}Body` as never)}
                  </p>
                </Reveal>
              </div>
            </article>
          )
        })}
      </div>

      <section className="container-shell section-space">
        <SectionHeading eyebrow={t('about.processEyebrow')} title={t('about.processTitle')} />
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-line lg:block" />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {STEPS.map((step, index) => (
              <Reveal key={step.key} delay={index * 0.08}>
                <div className="relative">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper text-terracotta">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[.16em] text-terracotta">
                    {num(index + 1)}
                  </p>
                  <h3 className="mt-2 text-[15px] font-bold leading-snug">
                    {t(`about.step${step.key}Title` as never)}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-ink/55">
                    {t(`about.step${step.key}Body` as never)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2400&q=85"
          alt={t('about.commitEyebrow')}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="container-shell relative py-28 text-center text-white lg:py-36">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-gold">
              {t('about.commitEyebrow')}
            </p>
            <blockquote className="mx-auto mt-7 max-w-4xl font-display text-3xl leading-snug sm:text-4xl lg:text-[2.9rem] lg:leading-[1.3]">
              “{t('about.commitQuote')}”
            </blockquote>
          </Reveal>
        </div>
      </section>
    </>
  )
}
