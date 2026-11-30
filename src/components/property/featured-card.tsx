import Image from 'next/image'
import Link from 'next/link'
import { BedDouble, Building2, LandPlot, Ruler, ShowerHead, Sofa } from 'lucide-react'
import { formatPrice } from '@/lib/format'
import type { Property } from '@/types/property'
import { useLocale } from '@/i18n/locale-provider'
import { localizedText } from '@/i18n/localize'

function TypeIcon({ type }: { type: Property['type'] }) {
  if (type === 'Land') return <LandPlot className="h-3.5 w-3.5" />
  return <Building2 className="h-3.5 w-3.5" />
}

export function FeaturedCard({
  property,
  priority = false,
  sizes = '(max-width: 768px) 86vw, 33vw',
}: {
  property: Property
  priority?: boolean
  sizes?: string
}) {
  const { locale, t } = useLocale()
  const title = localizedText(property.title, property.titleBn, locale)
  const typeLabel = t(`type.${property.type.toLowerCase()}` as 'type.land' | 'type.house' | 'type.flat')
  const infoBoxes = [
    {
      icon: Ruler,
      value: `${property.area.toLocaleString()} ${property.areaUnit}`,
      label: t('spec.area'),
    },
    ...(property.beds
      ? [{ icon: BedDouble, value: String(property.beds), label: t('spec.bedrooms') }]
      : []),
    ...(property.baths
      ? [{ icon: ShowerHead, value: String(property.baths), label: t('spec.bathrooms') }]
      : []),
    ...(property.type === 'House' && property.floor
      ? [{ icon: Sofa, value: property.floor, label: t('spec.floor') }]
      : []),
  ]
  const infoGridClass =
    infoBoxes.length >= 4
      ? 'grid-cols-2'
      : infoBoxes.length === 3
        ? 'grid-cols-3'
        : infoBoxes.length === 2
          ? 'grid-cols-2'
          : 'grid-cols-1'

  return (
    <article className="group h-full rounded-panel border border-line bg-paper p-3 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-float">
      <Link href={`/properties/${property.slug}`} className="flex h-full flex-col">
        <div className="image-frame aspect-[4/3] overflow-hidden rounded-[1.1rem]">
          <Image
            src={property.image}
            alt={title}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-terracotta">
            <TypeIcon type={property.type} />
            {typeLabel} · {localizedText(property.location, property.locationBn, locale).split(',')[0]}
          </p>
          <h3 className="display-type mt-2 truncate text-[25px] leading-none transition group-hover:text-terracotta">
            {title}
          </h3>
          <div className="mt-4 flex items-end justify-between gap-3">
            <p className="numeric text-xl font-extrabold">{formatPrice(property.price)}</p>
          </div>
          <div className={`mt-4 grid gap-2 ${infoGridClass}`}>
            {infoBoxes.map((box) => (
              <div key={box.label} className="rounded-xl bg-stone px-3 py-2.5">
                <p className="flex items-center gap-1.5 text-[13px] font-extrabold">
                  <box.icon className="h-4 w-4 shrink-0 text-terracotta" />
                  <span className="truncate">{box.value}</span>
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[.13em] text-ink/45">
                  {box.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Link>
    </article>
  )
}
