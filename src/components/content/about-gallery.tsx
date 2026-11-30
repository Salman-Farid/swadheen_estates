'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useLocale } from '@/i18n/locale-provider'
import { useMotionPreferences } from '@/experience/motion/motion-provider'

// About page only: a project mosaic that fills one solid rectangle — wide,
// portrait and square tiles packed with grid dense flow so the top and
// bottom edges stay straight with no gaps. Hovering (or tapping) flips a
// tile like a coin to reveal that project's information.
type Tile = {
  slug: string
  name: string
  location: string
  desc: string
  descBn: string
  img: string
  // span classes: base (2-col) then lg (6-col); text = how much copy fits on the back
  span: string
  text: 'full' | 'short' | 'mini'
}

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`

// Span pattern per 10-tile block, designed to tile a perfect rectangle in
// both the 2-column (8 rows) and 6-column (4 rows) grids.
const SPANS: Array<{ span: string; text: Tile['text'] }> = [
  { span: 'col-span-2 row-span-2 lg:col-span-3 lg:row-span-2', text: 'full' },
  { span: 'col-span-1 row-span-1 lg:col-span-1 lg:row-span-2', text: 'short' },
  { span: 'col-span-1 row-span-1 lg:col-span-2 lg:row-span-1', text: 'short' },
  { span: 'col-span-2 row-span-1 lg:col-span-1 lg:row-span-1', text: 'mini' },
  { span: 'col-span-1 row-span-2 lg:col-span-1 lg:row-span-1', text: 'mini' },
  { span: 'col-span-1 row-span-1 lg:col-span-2 lg:row-span-1', text: 'short' },
  { span: 'col-span-1 row-span-1 lg:col-span-2 lg:row-span-2', text: 'full' },
  { span: 'col-span-2 row-span-1 lg:col-span-2 lg:row-span-1', text: 'short' },
  { span: 'col-span-1 row-span-1 lg:col-span-2 lg:row-span-1', text: 'short' },
  { span: 'col-span-1 row-span-1 lg:col-span-2 lg:row-span-1', text: 'short' },
]

const PROJECTS: Array<Omit<Tile, 'span' | 'text'>> = [
  { slug: 'the-grove-bashundhara', name: 'The Grove, Bashundhara', location: 'Bashundhara R/A, Dhaka', desc: 'A low-density address shaped around shade, light and everyday rituals.', descBn: 'ছায়া, আলো আর দৈনন্দিন জীবনের ছন্দ ঘিরে গড়া কম ঘনত্বের একটি ঠিকানা।', img: img('photo-1596178067639-5c6e68aea6dc') },
  { slug: 'parkside-banani', name: 'Parkside Banani', location: 'Banani, Dhaka', desc: 'Homes that open to the park side of Banani — deep balconies, morning light and a slower pace in the middle of the city.', descBn: 'বনানীর পার্কের দিকে মুখ করা বাড়ি — বড় বারান্দা, সকালের আলো আর শহরের মাঝে ধীর গতির জীবন।', img: img('photo-1619994121345-b61cd610c5a6') },
  { slug: 'angina-gulshan', name: 'Angina Enclave, Gulshan', location: 'Gulshan 2, Dhaka', desc: 'A small enclave of courtyard houses in Gulshan 2, planned around one shared green court.', descBn: 'গুলশান ২ এ উঠানওয়ালা বাড়ির ছোট্ট একটি এনক্লেভ, মাঝখানে সবার জন্য একটি সবুজ উঠান।', img: img('photo-1783125127199-860da9744dcc') },
  { slug: 'lakeview-uttara', name: 'Lakeview Residences, Uttara', location: 'Sector 11, Uttara', desc: 'Lake-facing apartments in Uttara Sector 11 with wide windows, a rooftop garden and a residents club.', descBn: 'উত্তরা সেক্টর ১১ এ লেকমুখী অ্যাপার্টমেন্ট — বড় জানালা, ছাদের বাগান আর রেসিডেন্টস ক্লাব।', img: img('photo-1592276040264-e10344a6a10e') },
  { slug: 'pallabi-heights', name: 'Pallabi Heights, Mirpur DOHS', location: 'Mirpur DOHS, Dhaka', desc: 'Calm, well-kept apartment living inside Mirpur DOHS — wide roads, greenery and strong community facilities.', descBn: 'মিরপুর ডিওএইচএসের ভেতরে শান্ত, গোছানো অ্যাপার্টমেন্ট জীবন — চওড়া রাস্তা, সবুজ আর ভালো কমিউনিটি সুবিধা।', img: img('photo-1432297984334-707d34c4163a') },
  { slug: 'baridhara-villas', name: 'Baridhara Villas', location: 'Baridhara, Dhaka', desc: 'A handful of large private villas in the diplomatic zone — high walls, deep gardens and complete privacy.', descBn: 'ডিপ্লোম্যাটিক জোনে হাতে গোনা কয়েকটি বড় ব্যক্তিগত ভিলা — উঁচু দেয়াল, বড় বাগান আর পূর্ণ গোপনীয়তা।', img: img('photo-1724688078741-6d89e587e809') },
  { slug: 'purbachal-greens', name: 'Purbachal Greens', location: 'Purbachal New Town, Dhaka', desc: 'Serviced residential plots in Purbachal New Town, near the lake and the 300-feet highway.', descBn: 'পূর্বাচল নিউ টাউনে সব সুবিধাসহ আবাসিক প্লট, লেক আর ৩০০ ফুট হাইওয়ের কাছে।', img: img('photo-1511802269876-bf873cc7b2c5') },
  { slug: 'banani-sky', name: 'Banani Sky', location: 'Road 11, Banani', desc: 'A tall, light-filled tower on Banani Road 11 — the shops and cafes of Banani at your doorstep.', descBn: 'বনানী রোড ১১ এ উঁচু, আলোভরা একটি টাওয়ার — বনানীর দোকান আর ক্যাফে একদম দরজায়।', img: img('photo-1571236673892-13d222da2019') },
  { slug: 'lake-terrace-dhanmondi', name: 'Lake Terrace, Dhanmondi', location: 'Dhanmondi 27, Dhaka', desc: 'Apartments above the Dhanmondi lake edge — evening walks, old trees and the neighbourhood everyone loves.', descBn: 'ধানমন্ডি লেকের পাড়ে অ্যাপার্টমেন্ট — সন্ধ্যায় হাঁটা, পুরনো গাছ আর সবার প্রিয় পাড়া।', img: img('photo-1542309175-9b88d743f89f') },
  { slug: 'uttara-courtyards', name: 'Uttara Courtyards', location: 'Sector 7, Uttara', desc: 'Low-rise courtyard villas in Uttara Sector 7, each with its own garden court and terrace.', descBn: 'উত্তরা সেক্টর ৭ এ নিচু উঠানওয়ালা ভিলা, প্রতিটার নিজস্ব বাগান উঠান আর টেরেস।', img: img('photo-1706808849780-7a04fbac83ef') },
  { slug: 'bashundhara-north-plots', name: 'Bashundhara North Plots', location: 'Block N, Bashundhara R/A', desc: 'Ready plots in Block N of Bashundhara — wide internal roads, all utilities and quick registry.', descBn: 'বসুন্ধরার ব্লক এন এ প্রস্তুত প্লট — চওড়া ভেতরের রাস্তা, সব ইউটিলিটি আর দ্রুত রেজিস্ট্রি।', img: img('photo-1719254416667-b9afcd05f6b1') },
  { slug: 'townhall-residences', name: 'Town Hall Residences', location: 'Mohammadpur, Dhaka', desc: 'Honest, well-built family apartments near Mohammadpur Town Hall — schools, markets and transport close by.', descBn: 'মোহাম্মদপুর টাউন হলের কাছে সৎভাবে তৈরি পারিবারিক অ্যাপার্টমেন্ট — স্কুল, বাজার আর যাতায়াত কাছেই।', img: img('photo-1605267143746-999bf61d0d08') },
  { slug: 'gulshan-avenue', name: 'Gulshan Avenue Residences', location: 'Gulshan 1, Dhaka', desc: 'Large-format residences just off Gulshan Avenue — concierge, club floor and valet parking.', descBn: 'গুলশান অ্যাভিনিউয়ের পাশে বড় আকারের রেসিডেন্স — কনসিয়ার্জ, ক্লাব ফ্লোর আর ভ্যালেট পার্কিং।', img: img('photo-1748534262365-2825158389a2') },
  { slug: 'aftabnagar-lakeside', name: 'Aftabnagar Lakeside Plots', location: 'Aftabnagar, Dhaka', desc: 'Plots along the Aftabnagar lake — a quieter, greener edge of the city that is growing fast.', descBn: 'আফতাবনগর লেকের ধারে প্লট — শহরের শান্ত, সবুজ একটি প্রান্ত, যা দ্রুত বেড়ে উঠছে।', img: img('photo-1564245598219-2edc822c0ba8') },
  { slug: 'heritage-dhanmondi', name: 'Heritage Dhanmondi', location: 'Dhanmondi 8/A, Dhaka', desc: 'A carefully restored older building in Dhanmondi 8/A — high ceilings, thick walls and old-Dhaka calm.', descBn: 'ধানমন্ডি ৮/এ তে যত্নে সংস্কার করা পুরনো একটি ভবন — উঁচু ছাদ, মোটা দেয়াল আর পুরনো ঢাকার শান্ত ভাব।', img: img('photo-1681039580747-569f9cd54858') },
  { slug: 'mirpur-lake-residences', name: 'Mirpur Lake Residences', location: 'Mirpur 12, Dhaka', desc: 'New towers beside the Mirpur lake with a podium garden, gym and community hall.', descBn: 'মিরপুর লেকের পাশে নতুন টাওয়ার, সঙ্গে পোডিয়াম বাগান, জিম আর কমিউনিটি হল।', img: img('photo-1501688639626-9804fb1ad475') },
  { slug: 'bashundhara-riverview', name: 'Bashundhara Riverview', location: 'Bashundhara R/A, Dhaka', desc: 'River-breeze apartments at the quieter end of Bashundhara, with a long green promenade in front.', descBn: 'বসুন্ধরার শান্ত প্রান্তে নদীর হাওয়ার অ্যাপার্টমেন্ট, সামনে লম্বা সবুজ প্রমেনাড।', img: img('photo-1781484966813-7a7dd4d305cd') },
  { slug: 'uttara-13-towers', name: 'Uttara Sector 13 Towers', location: 'Sector 13, Uttara', desc: 'Twin towers in Uttara Sector 13 near the metro line — compact, bright and easy to maintain.', descBn: 'মেট্রো লাইনের কাছে উত্তরা সেক্টর ১৩ এ জোড়া টাওয়ার — গোছানো, আলোভরা আর সহজে রক্ষণাবেক্ষণযোগ্য।', img: img('photo-1515263487990-61b07816b324') },
  { slug: 'banani-11-residences', name: 'Banani 11 Residences', location: 'Road 11, Banani', desc: 'Boutique residences on Banani Road 11 — few neighbours, large rooms and a green roof terrace.', descBn: 'বনানী রোড ১১ এ বুটিক রেসিডেন্স — কম প্রতিবেশী, বড় ঘর আর সবুজ ছাদের টেরেস।', img: img('photo-1545324418-cc1a3fa10c00') },
  { slug: 'dhanmondi-lake-homes', name: 'Dhanmondi Lake Homes', location: 'Dhanmondi 32, Dhaka', desc: 'A small collection of lake-side homes near Dhanmondi 32 — the lake at the end of the street.', descBn: 'ধানমন্ডি ৩২ এর কাছে লেকপাড়ের ছোট্ট একটি বাড়ির সংগ্রহ — রাস্তার শেষেই লেক।', img: img('photo-1706808849777-96e0d7be3bb7') },
]

const TILES: Tile[] = PROJECTS.map((project, index) => ({
  ...project,
  span: SPANS[index % SPANS.length]!.span,
  text: SPANS[index % SPANS.length]!.text,
}))

export function AboutGallery({ caption, imageAlt }: { caption: string; imageAlt: string }) {
  const { locale } = useLocale()
  const { reducedMotion } = useMotionPreferences()
  const [flipped, setFlipped] = useState<number | null>(null)
  return (
    <div className="mt-16">
      <div className="grid auto-rows-[104px] grid-cols-2 gap-4 [grid-auto-flow:dense] lg:auto-rows-[128px] lg:grid-cols-6">
        {TILES.map((tile, index) => (
          <motion.div
            key={tile.slug}
            className={`relative hover:z-30 ${tile.span}`}
            initial={reducedMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 110, damping: 16, mass: 0.9, delay: (index % 10) * 0.05 }}
          >
            <div className="group h-full [perspective:1200px]">
              <div
                role="button"
                tabIndex={0}
                aria-label={tile.name}
                onClick={() => setFlipped(flipped === index ? null : index)}
                className={`relative h-full w-full cursor-pointer transition-transform duration-[750ms] [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(.3,.7,.3,1)] group-hover:[transform:rotateY(180deg)] ${
                  flipped === index ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                <div className="absolute inset-0 overflow-hidden rounded-panel [backface-visibility:hidden]">
                  <Image
                    src={tile.img}
                    alt={index === 0 ? imageAlt : tile.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col overflow-hidden rounded-panel border border-line bg-paper p-4 text-ink [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-terracotta">
                    {tile.location}
                  </p>
                  <h3 className="mt-2 font-display text-base leading-snug text-moss sm:text-lg">
                    {tile.name}
                  </h3>
                  {tile.text !== 'mini' && (
                    <p
                      className={`mt-2 text-[12.5px] leading-6 text-ink/65 ${
                        tile.text === 'full' ? 'line-clamp-[8]' : 'line-clamp-3'
                      }`}
                    >
                      {locale === 'bn' ? tile.descBn : tile.desc}
                    </p>
                  )}
                  <Link
                    href={`/projects/${tile.slug}`}
                    onClick={(event) => event.stopPropagation()}
                    className="mt-auto pt-3 text-[11px] font-bold uppercase tracking-[.14em] text-terracotta underline-offset-4 hover:underline"
                  >
                    {locale === 'bn' ? 'প্রজেক্টটি দেখুন' : 'View project'}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-8 font-display text-2xl leading-tight text-ink sm:text-3xl">{caption}</p>
    </div>
  )
}
