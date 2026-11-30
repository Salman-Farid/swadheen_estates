'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Bookmark } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { articles, getArticle, type Article } from '@/data/articles'
import { useLocale } from '@/i18n/locale-provider'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

// Journal listing screen, rebuilt to the owner's supplied editorial design
// (2026-11-30): masthead with filter chips, a featured story card, a curated
// row, a special feature block and a newsletter band. Site header and footer
// stay untouched (rendered by JournalPage around this screen).
type Bucket = 'field' | 'planning' | 'architecture' | 'interior' | 'legal'

const META: Record<string, { chip: string; tag: string; bucket: Bucket; cta?: string }> = {
  'which-area-suits-you': { chip: 'journal.chipSurvey', tag: 'journal.tagFeatured', bucket: 'field' },
  'five-questions-before-buying-land': {
    chip: 'journal.chipLand',
    tag: 'journal.tagPlan',
    bucket: 'planning',
  },
  'a-home-built-around-daylight': {
    chip: 'journal.chipLight',
    tag: 'journal.tagTalk',
    bucket: 'architecture',
  },
  'japandi-nordic-small-spaces': {
    chip: 'journal.chipInteriorImg',
    tag: 'journal.tagDesign',
    bucket: 'interior',
  },
  'nature-meets-concrete': {
    chip: 'journal.chipInterview',
    tag: 'journal.tagFeature',
    bucket: 'architecture',
    cta: 'journal.readInterview',
  },
  'terrace-apartments-gulshan-banani': {
    chip: 'journal.chipPenthouse',
    tag: 'journal.tagHousing',
    bucket: 'architecture',
  },
  'terracotta-brick-louvres': {
    chip: 'journal.chipMaterial',
    tag: 'journal.tagResearch',
    bucket: 'architecture',
    cta: 'journal.readStory',
  },
  'rajuk-deed-verification-mistakes': {
    chip: 'journal.chipLegalImg',
    tag: 'journal.tagLaw',
    bucket: 'legal',
    cta: 'journal.readAdvice',
  },
}

const CHIPS: Array<{ id: 'all' | Bucket; key: string }> = [
  { id: 'all', key: 'journal.chipAll' },
  { id: 'field', key: 'journal.chipField' },
  { id: 'planning', key: 'journal.chipPlanning' },
  { id: 'architecture', key: 'journal.chipArchitecture' },
  { id: 'interior', key: 'journal.chipInterior' },
  { id: 'legal', key: 'journal.chipLegal' },
]

export function JournalScreen() {
  const { t, locale } = useLocale()
  const [filter, setFilter] = useState<'all' | Bucket>('all')
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [joined, setJoined] = useState(false)

  const featured = getArticle('which-area-suits-you') ?? articles[0]
  const curated = [
    getArticle('five-questions-before-buying-land'),
    getArticle('a-home-built-around-daylight'),
    getArticle('japandi-nordic-small-spaces'),
  ].filter((a): a is Article => Boolean(a))
  const feature = getArticle('nature-meets-concrete')
  const medium = getArticle('terrace-apartments-gulshan-banani')
  const minis = [
    getArticle('terracotta-brick-louvres'),
    getArticle('rajuk-deed-verification-mistakes'),
  ].filter((a): a is Article => Boolean(a))

  const visible = (article: Article) =>
    filter === 'all' || META[article.slug]?.bucket === filter

  const toggleSaved = (slug: string) =>
    setSaved((current) => {
      const next = new Set(current)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })

  const bookmark = (article: Article) => (
    <button
      type="button"
      aria-label={t(article.titleKey)}
      onClick={() => toggleSaved(article.slug)}
      className="shrink-0 text-ink/35 transition hover:text-terracotta"
    >
      <Bookmark
        className={cn('h-4 w-4', saved.has(article.slug) && 'fill-terracotta text-terracotta')}
      />
    </button>
  )

  const meta = (article: Article) => (
    <p className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em]">
      <span className="text-terracotta">{t(article.categoryKey)}</span>
      <span className="text-ink/30">•</span>
      <span className="font-semibold normal-case tracking-normal text-ink/45">{t(article.readKey)}</span>
    </p>
  )

  const imageChip = (article: Article, dark = false) => (
    <span
      className={cn(
        'absolute rounded-full px-3 py-1.5 text-[10.5px] font-bold backdrop-blur',
        dark ? 'bottom-4 left-4 bg-ink/70 text-white' : 'left-3 top-3 bg-white/90 text-ink',
      )}
    >
      {t(META[article.slug]?.chip ?? '')}
    </span>
  )

  const bigCard = (article: Article, ctaKey?: string) => (
    <Reveal>
      <article className="grid overflow-hidden rounded-[1.75rem] border border-line bg-paper lg:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-[300px] lg:min-h-[420px]">
          <Image
            src={article.heroImage}
            alt={t(article.titleKey)}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
          {imageChip(article, true)}
        </div>
        <div className="flex flex-col p-7 sm:p-10">
          {meta(article)}
          <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            <Link href={`/journal/${article.slug}`} className="transition hover:text-terracotta">
              {t(article.titleKey)}
            </Link>
          </h3>
          <p className="mt-4 leading-7 text-ink/60">{article.content[locale].excerpt}</p>
          {article.slug === featured?.slug && (
            <blockquote className="mt-6 border-l-2 border-terracotta pl-4 text-[15px] leading-7 text-ink/75">
              “{t('journal.featuredQuote')}”
            </blockquote>
          )}
          <div className="mt-auto flex items-center justify-between gap-4 pt-8">
            <Link
              href={`/journal/${article.slug}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-terracotta transition hover:gap-3"
            >
              {t(ctaKey ?? META[article.slug]?.cta ?? 'journal.readFull')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[.14em] text-ink/40">
                {t(META[article.slug]?.tag ?? '')}
              </span>
              {bookmark(article)}
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  )

  const card = (article: Article) => (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-paper">
      <div className="relative aspect-[16/10]">
        <Image
          src={article.heroImage}
          alt={t(article.titleKey)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        {imageChip(article)}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {meta(article)}
        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug">
          <Link href={`/journal/${article.slug}`} className="transition group-hover:text-terracotta">
            {t(article.titleKey)}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink/55">
          {article.content[locale].excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Link
            href={`/journal/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink transition hover:text-terracotta"
          >
            {t(META[article.slug]?.cta ?? 'journal.readFull')}
            <ArrowUpRight className="h-3.5 w-3.5 text-terracotta" />
          </Link>
          <span className="flex items-center gap-3">
            <span className="text-[10.5px] font-semibold uppercase tracking-[.12em] text-ink/40">
              {t(META[article.slug]?.tag ?? '')}
            </span>
            {bookmark(article)}
          </span>
        </div>
      </div>
    </article>
  )

  const onJoin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setJoined(true)
  }

  return (
    <main className="container-shell py-12 lg:py-16">
      <section className="border-b border-line pb-12">
        <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[.2em] text-ink/50">
          <span className="h-2 w-2 rounded-full bg-terracotta" />
          {t('journal.mastheadEyebrow')}
        </p>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.08] sm:text-6xl lg:text-7xl">
          {t('journal.mastheadTitle1')}
          <span className="block text-terracotta">{t('journal.mastheadTitle2')}</span>
        </h1>
        <p className="mt-6 max-w-2xl leading-7 text-ink/60">{t('journal.mastheadIntro')}</p>
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-sm font-semibold text-ink/70">{t('journal.filterLabel')}</span>
          {CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilter(chip.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-[13px] font-medium transition',
                filter === chip.id
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-paper text-ink/70 hover:border-terracotta hover:text-terracotta',
              )}
            >
              {t(chip.key)}
            </button>
          ))}
        </div>
      </section>

      {featured && <div className="mt-12">{bigCard(featured)}</div>}

      <div className="mt-16 flex items-end justify-between gap-6 border-b border-line pb-4">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">{t('journal.curatedTitle')}</h2>
        <span className="hidden text-[11px] font-semibold tracking-[.2em] text-ink/40 sm:block">
          {t('journal.curatedSide')}
        </span>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {curated.filter(visible).map((article, index) => (
          <Reveal key={article.slug} delay={index * 0.06} className="h-full">
            {card(article)}
          </Reveal>
        ))}
      </div>

      <div className="mt-20 flex items-end justify-between gap-6 border-b border-line pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.18em] text-terracotta">
            {t('journal.specialEyebrow')}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {t('journal.specialTitle')}
          </h2>
        </div>
        <span className="hidden text-[11px] font-semibold tracking-[.2em] text-ink/40 lg:block">
          {t('journal.specialSide')}
        </span>
      </div>
      {feature && visible(feature) && <div className="mt-8">{bigCard(feature)}</div>}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {medium && visible(medium) && (
          <Reveal className="h-full">{card(medium)}</Reveal>
        )}
        <div className="grid content-start gap-6">
          {minis.filter(visible).map((article) => (
            <Reveal key={article.slug}>
              <article className="group flex gap-4 rounded-[1.5rem] border border-line bg-paper p-4">
                <div className="relative h-28 w-32 shrink-0 overflow-hidden rounded-xl sm:w-44">
                  <Image
                    src={article.heroImage}
                    alt={t(article.titleKey)}
                    fill
                    sizes="176px"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col py-1">
                  {meta(article)}
                  <h3 className="mt-2 font-display text-[15px] font-bold leading-snug sm:text-base">
                    <Link
                      href={`/journal/${article.slug}`}
                      className="transition group-hover:text-terracotta"
                    >
                      {t(article.titleKey)}
                    </Link>
                  </h3>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <Link
                      href={`/journal/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink transition hover:text-terracotta"
                    >
                      {t(META[article.slug]?.cta ?? 'journal.readFull')}
                      <ArrowUpRight className="h-3.5 w-3.5 text-terracotta" />
                    </Link>
                    <span className="flex items-center gap-3">
                      <span className="hidden text-[10.5px] font-semibold uppercase tracking-[.12em] text-ink/40 sm:block">
                        {t(META[article.slug]?.tag ?? '')}
                      </span>
                      {bookmark(article)}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <section className="mt-20 rounded-[2rem] bg-stone px-6 py-14 text-center sm:px-12">
        <Reveal>
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-terracotta">
            {t('journal.newsEyebrow')}
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
            {t('journal.newsTitle')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-ink/55">{t('journal.newsBody')}</p>
          {joined ? (
            <p className="mt-8 text-base font-bold text-terracotta">{t('journal.newsDone')}</p>
          ) : (
            <form
              onSubmit={onJoin}
              className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder={t('journal.newsPlaceholder')}
                className="flex-1 rounded-full border border-line bg-paper px-5 py-3 text-sm text-ink outline-none transition placeholder:text-ink/40 focus:border-terracotta"
              />
              <button
                type="submit"
                className="rounded-full bg-terracotta px-7 py-3 text-sm font-bold text-white transition hover:bg-terracotta-deep"
              >
                {t('journal.newsButton')}
              </button>
            </form>
          )}
          <p className="mt-4 text-[11px] text-ink/40">{t('journal.newsNote')}</p>
        </Reveal>
      </section>
    </main>
  )
}
