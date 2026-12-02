import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass, Home, Images, LayoutGrid, MapPin, Quote, Sparkles } from 'lucide-react'
import { GALLERY, PAGE_THUMBS } from '../data/media'
import { NAV_LINKS } from '../data/site'
import { prefersReducedMotion, useIsDesktop } from '../lib/hooks'
import { MobileHeader } from '../components/MobileNav'

const SLIDE_MS = 5000
const PHOTOS = GALLERY.exterior

// One line under each section's name.
const BLURBS = {
  '/': 'Sky residences above Mumbai Central',
  '/vision': 'The architects’ story',
  '/views': 'The view from every floor',
  '/floor-plans': '4 & 5 BHK layouts, floor by floor',
  '/amenities': 'Sky pool, theatre, banquet & more',
  '/location': 'Travel times to everything nearby',
  '/gallery': 'The tower and its amenities',
}
const SECTIONS = NAV_LINKS.filter((l) => BLURBS[l.to])

// The same icons as the phone menu.
const ICONS = {
  '/': Home,
  '/vision': Quote,
  '/views': Compass,
  '/floor-plans': LayoutGrid,
  '/amenities': Sparkles,
  '/location': MapPin,
  '/gallery': Images,
}

// Seven cards. Laptop, tablet and sideways phone: four on top and three centred below (a 24-column
// grid, six columns a card). Upright phone: Overview as a wide card on top, the other six two across.
const WIDE = 'md:col-span-6 land:col-span-6'
// Pictures of the whole tower: shown whole (over a soft blurred copy) so the building is never cut.
const WHOLE = new Set(['/', '/vision'])
const CARD_SPANS = [
  `col-span-2 ${WIDE}`,
  WIDE,
  WIDE,
  WIDE,
  `${WIDE} md:col-start-4 land:col-start-4`,
  WIDE,
  WIDE,
]

/** Photos of the tower from the gallery, fading from one to the next with a slow zoom. */
function PhotoBackdrop() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const t = setInterval(() => setIndex((i) => (i + 1) % PHOTOS.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {PHOTOS.map((p, i) => (
        <img
          key={p.src}
          src={p.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            opacity: i === index ? 1 : 0,
            transform: i === index ? 'scale(1.08)' : 'scale(1)',
            transition: `opacity 1.4s ease, transform ${i === index ? SLIDE_MS + 1400 : 1400}ms linear`,
          }}
        />
      ))}
      {/* Darken the photos so the cards and headline read clearly. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(22_17_14/0.7)_0%,rgb(22_17_14/0.25)_40%,rgb(22_17_14/0.6)_100%)]" />
    </div>
  )
}

/**
 * The Explore screen, opened from the home page: every section of the site as a card, over photos
 * of the tower that change by themselves. A card opens its section.
 */
export default function Explore() {
  const isDesktop = useIsDesktop()
  return (
    <div className="absolute inset-0">
      <PhotoBackdrop />
      {!isDesktop && <MobileHeader />}

      <div
        className={`absolute inset-x-0 flex flex-col ${
          isDesktop
            ? 'bottom-10 top-[100px] mx-auto max-w-[1180px] px-8'
            : 'bottom-[var(--nav-h)] top-0 px-3 pb-4 pt-[calc(max(0.5rem,env(safe-area-inset-top))+3.5rem)] xs:px-4 land:pb-2 land:pt-[calc(max(0.375rem,env(safe-area-inset-top))+2.75rem)]'
        }`}
      >
        <header className="shrink-0 land:hidden">
          <p className="eyebrow">Explore Tughra Royale</p>
          <h1 className="mt-2 font-display text-[24px] font-semibold leading-tight tracking-[-0.01em] xs:text-[26px] lg:text-[clamp(30px,3vw,42px)] compact:mt-1 compact:text-[24px]">
            Where would you like to go?
          </h1>
        </header>

        <nav
          aria-label="Sections"
          className="mt-4 grid min-h-0 flex-1 grid-cols-2 grid-rows-4 gap-2.5 xs:gap-3 md:grid-cols-24 md:grid-rows-2 lg:mt-6 lg:gap-4 compact:mt-3 land:mt-0 land:grid-cols-24 land:grid-rows-2 land:gap-2"
        >
          {SECTIONS.map((s, i) => {
            const Icon = ICONS[s.to]
            const whole = WHOLE.has(s.to)
            return (
              <Link
                key={s.to}
                to={s.to}
                className={`group relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#17110d] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7)] transition duration-500 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[0_22px_50px_-12px_rgb(212_168_90/0.35)] ${CARD_SPANS[i]}`}
              >
                {/* Picture */}
                <div className="relative min-h-0 flex-1 overflow-hidden">
                  {whole && <img src={PAGE_THUMBS[s.to]} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-80 blur-2xl saturate-150" />}
                  <img
                    src={PAGE_THUMBS[s.to]}
                    alt=""
                    className={`absolute inset-0 h-full w-full transition duration-[900ms] ease-out group-hover:scale-[1.06] ${whole ? 'object-contain' : 'object-cover'}`}
                  />
                  {/* Soft shade at the foot of the picture so it melts into the panel. */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#17110d] to-transparent" />
                  <span className="absolute left-2.5 top-2.5 rounded-full border border-white/15 bg-black/45 px-2 py-0.5 font-display text-[11px] tabular-nums tracking-[0.12em] text-ink/85 lg:left-3.5 lg:top-3.5 lg:text-[12px]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Name panel, with the icon sitting on its top edge */}
                <div className="relative shrink-0 border-t border-gold/25 px-3 pb-2.5 pt-6 xs:pt-7 lg:px-5 lg:pb-4 lg:pt-8 compact:pt-5 land:pb-1.5 land:pt-4">
                  <span className="absolute left-3 top-0 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-gold/60 bg-[#17110d] text-gold shadow-lg shadow-black/50 transition duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-[#1a130d] xs:h-10 xs:w-10 lg:left-5 lg:h-12 lg:w-12 compact:h-8 compact:w-8 land:h-7 land:w-7">
                    <Icon className="h-4 w-4 xs:h-[18px] xs:w-[18px] lg:h-[22px] lg:w-[22px] land:h-3.5 land:w-3.5" strokeWidth={1.6} />
                  </span>
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-display text-[15px] font-semibold xs:text-[16px] lg:text-[19px] land:text-[14px]">{s.label}</p>
                      <p className="mt-0.5 hidden truncate text-[12px] text-ink/60 md:block lg:text-[13px] land:hidden compact:max-lg:hidden">{BLURBS[s.to]}</p>
                    </div>
                    <ArrowUpRight
                      size={isDesktop ? 20 : 16}
                      className="shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
