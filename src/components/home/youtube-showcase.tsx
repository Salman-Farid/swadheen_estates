'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { ProjectVideo } from '@/types/video'
import { youtubeEmbedUrl } from '@/data/videos'
import { ButtonLink } from '@/components/ui/button'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { useMotionPreferences } from '@/experience/motion/motion-provider'
import { cn } from '@/lib/utils'

function YouTubeFrame({ video, className }: { video: ProjectVideo; className?: string }) {
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const isShort = video.kind === 'SHORT'

  useEffect(() => {
    const start = window.setTimeout(() => setPlaying(true), 150)
    const markReady = window.setTimeout(() => setReady(true), 4000)
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(markReady)
    }
  }, [video.id])

  // Shorts play clean: no controls, no seeking, no captions — and with sound.
  // Browsers only allow autoplay muted, so the player starts muted and is
  // unmuted programmatically: immediately where the browser permits it, and
  // on the visitor's first touch/click/keypress everywhere else.
  useEffect(() => {
    if (!isShort || !playing) return
    const send = (func: string, args: unknown[] = []) => {
      frameRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*',
      )
    }
    const unmute = () => {
      send('unMute')
      send('setVolume', [100])
    }
    const attempts = [window.setTimeout(unmute, 900), window.setTimeout(unmute, 2200)]
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'touchstart']
    events.forEach((name) => window.addEventListener(name, unmute))
    return () => {
      attempts.forEach((timer) => window.clearTimeout(timer))
      events.forEach((name) => window.removeEventListener(name, unmute))
    }
  }, [isShort, playing, video.id])

  return (
    <div className={cn('relative overflow-hidden rounded-panel bg-ink', className)}>
      {!playing && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 z-10 block w-full text-left"
          aria-label={`Play ${video.title}`}
        >
          <Image
            src={video.thumbnailUrl}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover opacity-85 transition duration-700 hover:scale-105 hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/10" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink shadow-float transition hover:scale-105">
            <Play className="ml-1 h-5 w-5 fill-current" />
          </span>
          <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[.17em] text-gold">
                {video.projectName}
              </span>
              <span className="video-display-title mt-2 block font-display text-3xl">{video.title}</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-gold" />
          </span>
        </button>
      )}
      {playing && (
        <iframe
          key={video.id}
          ref={frameRef}
          title={video.title}
          src={
            isShort
              ? `${youtubeEmbedUrl(video)}&autoplay=1&mute=1&controls=0&disablekb=1&cc_load_policy=0&enablejsapi=1`
              : `${youtubeEmbedUrl(video)}&autoplay=1&mute=1`
          }
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          onLoad={() => setReady(true)}
        />
      )}
      {playing && !ready && (
        <span className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-ink/40">
          <span className="h-10 w-10 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        </span>
      )}
    </div>
  )
}

export function YouTubeShowcase({ videos }: { videos: ProjectVideo[] }) {
  const { reducedMotion } = useMotionPreferences()
  // The catalogue comes from the server (database first, static fallback) —
  // the admin panel is the single source of truth for what plays here.
  const catalog = videos
  const [activeShort, setActiveShort] = useState(
    () => catalog.find((video) => video.kind === 'SHORT')?.id ?? '',
  )
  const [activeFilm, setActiveFilm] = useState(
    () => catalog.find((video) => video.kind === 'VIDEO')?.id ?? '',
  )

  const shorts = useMemo(() => catalog.filter((video) => video.kind === 'SHORT'), [catalog])
  const films = useMemo(() => catalog.filter((video) => video.kind === 'VIDEO'), [catalog])
  const selectedShort = shorts.find((video) => video.id === activeShort) ?? shorts[0]
  const featuredFilm = films.find((video) => video.id === activeFilm) ?? films[0]

  useEffect(() => {
    if (reducedMotion || shorts.length < 2) return
    const timer = window.setInterval(() => {
      setActiveShort((current) => {
        const currentIndex = shorts.findIndex((video) => video.id === current)
        return shorts[(currentIndex + 1 + shorts.length) % shorts.length]?.id ?? current
      })
    }, 6500)
    return () => window.clearInterval(timer)
  }, [reducedMotion, shorts])

  useEffect(() => {
    if (reducedMotion || films.length < 2) return
    const timer = window.setInterval(() => {
      setActiveFilm((current) => {
        const currentIndex = films.findIndex((video) => video.id === current)
        return films[(currentIndex + 1 + films.length) % films.length]?.id ?? current
      })
    }, 12000)
    return () => window.clearInterval(timer)
  }, [films, reducedMotion])

  if (!selectedShort && !featuredFilm) return null

  return (
    <>
      {shorts.length > 0 && (
        <section className="section-space bg-stone">
          <div className="container-shell">
            <SectionHeading
              eyebrow="From the field · YouTube Shorts"
              title="Small moments. A different feeling."
              description="A closer look at the thresholds, materials and light that make a place feel like yours."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
              <Reveal className="relative">
                <div className="relative mx-auto aspect-[9/14] max-w-[350px] overflow-hidden rounded-panel bg-ink shadow-float">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedShort?.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      className="absolute inset-0"
                    >
                      {selectedShort && (
                        <YouTubeFrame video={selectedShort} className="h-full rounded-none" />
                      )}
                    </motion.div>
                  </AnimatePresence>
                  <span className="pointer-events-none absolute inset-x-0 top-0 z-30 bg-gradient-to-b from-ink/75 via-ink/25 to-transparent p-4 pb-12 text-[11px] leading-5 text-white/90">
                    Vertical stories made for the details you pass quickly in real life — a shadow line, a
                    courtyard, a view opening at the end of a hall.
                  </span>
                </div>
              </Reveal>
              <div className="flex flex-col justify-center">
                <div className="grid max-h-[570px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
                  {shorts.map((video, index) => (
                    <button
                      type="button"
                      key={video.id}
                      onClick={() => setActiveShort(video.id)}
                      className={cn(
                        'group flex items-center gap-4 rounded-2xl border p-3 text-left transition',
                        selectedShort?.id === video.id
                          ? 'border-terracotta bg-paper shadow-soft'
                          : 'border-transparent hover:border-line hover:bg-paper/70',
                      )}
                    >
                      <span className="relative h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-ink">
                        <Image src={video.thumbnailUrl} alt="" fill sizes="48px" className="object-cover" />
                        <span className="absolute inset-0 flex items-center justify-center bg-ink/20">
                          <Play className="h-3.5 w-3.5 fill-white text-white" />
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-[.14em] text-terracotta">
                          0{index + 1} · Short
                        </span>
                        <span className="mt-1 block truncate text-sm font-bold group-hover:text-terracotta">
                          {video.title}
                        </span>
                        <span className="mt-1 block truncate text-xs text-ink/45">{video.description}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition group-hover:text-terracotta" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      {featuredFilm && (
        <section className="section-space border-y border-line bg-white/70 text-ink shadow-soft backdrop-blur-2xl dark:border-white/10 dark:bg-paper/10">
          <div className="container-shell">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
              <Reveal>
                <div className="relative overflow-hidden rounded-panel">
                  <YouTubeFrame video={featuredFilm} className="aspect-video rounded-none" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-30 bg-gradient-to-b from-ink/70 via-ink/20 to-transparent p-5 pb-14 sm:p-7 sm:pb-16">
                    <p className="text-[10px] font-bold uppercase tracking-[.17em] text-gold">
                      Wide films · YouTube
                    </p>
                    <h2 className="mt-2 whitespace-nowrap font-display text-2xl text-white sm:text-4xl">
                      Stay for <em className="font-normal text-gold">the long view.</em>
                    </h2>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div>
                  <p className="max-w-md text-sm leading-7 text-ink/60">{featuredFilm.description}</p>
                  <div className="mt-8 grid gap-2">
                    {films.map((film, index) => (
                      <button
                        key={film.id}
                        type="button"
                        onClick={() => setActiveFilm(film.id)}
                        aria-pressed={featuredFilm.id === film.id}
                        className={cn(
                          'group flex items-center gap-3 rounded-2xl border p-2 text-left transition',
                          featuredFilm.id === film.id
                            ? 'border-terracotta bg-white shadow-soft dark:bg-white/5'
                            : 'border-line hover:border-terracotta/60 hover:bg-white/70 dark:hover:bg-white/5',
                        )}
                      >
                        <span className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-xl bg-ink/60">
                          <Image
                            src={film.thumbnailUrl}
                            alt=""
                            fill
                            sizes="96px"
                            className="object-cover transition duration-500 group-hover:scale-105"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-ink/20">
                            <Play className="h-3.5 w-3.5 fill-white text-white" />
                          </span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[10px] font-bold uppercase tracking-[.14em] text-terracotta">
                            0{index + 1} · Wide film
                          </span>
                          <span className="mt-1 block truncate text-sm font-bold text-ink group-hover:text-terracotta">
                            {film.title}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/35 transition group-hover:text-terracotta" />
                      </button>
                    ))}
                  </div>
                  <ButtonLink
                    href={featuredFilm.youtubeUrl}
                    variant="primary"
                    className="mt-8"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch on YouTube <ArrowUpRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
