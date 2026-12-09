import { Fragment, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { VISIONS } from '../data/vision'
import { prefersReducedMotion, useIsDesktop, useIsLandscapePhone, useIsRoomy } from '../lib/hooks'
import { Segmented } from '../components/ui'
import { MobileHeader } from '../components/MobileNav'

const TABS = VISIONS.map((v) => ({ value: v.id, label: v.tab }))
const BRAND = 'TUGHRA ROYALE'

/** Text with the project's name picked out in gold. */
function Brand({ text }) {
  const parts = text.split(BRAND)
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && <span className="font-semibold tracking-[0.04em] text-gold-soft">{BRAND}</span>}
    </Fragment>
  ))
}

const initials = (name) =>
  name
    .replace(/^Ar\.?\s*/i, '')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)

/** The tower at golden hour, dimmed and blurred behind the page. */
function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img src="/media/exterior/golden-hour-sm.webp" alt="" className="h-full w-full scale-110 object-cover opacity-[0.2] blur-2xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/60 to-bg" />
      <div className="absolute -left-[10%] top-[8%] h-[60%] w-[55%] rounded-full bg-gold/[0.07] blur-3xl" />
    </div>
  )
}

/**
 * An arch-shaped portrait, echoing the tower's curved crown, inside a thin gold line.
 * Without a photo it shows a soft shimmering placeholder (the gold seal and the person's
 * initials); with one, the photo fades in over it as soon as it has loaded.
 */
function PortraitFrame({ vision, className = '' }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`aspect-[4/5] rounded-t-[999px] rounded-b-2xl border border-gold/35 p-1.5 ${className}`}>
      <div className="ph-sweep relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-xl bg-gradient-to-b from-[#2d2219] via-[#201813] to-[#17110e]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgb(212_168_90/0.16),transparent_62%)]" />
        <div className={`absolute inset-0 flex flex-col items-center justify-center gap-[6%] transition-opacity duration-700 ${loaded ? 'opacity-0' : 'opacity-100'}`}>
          <img src="/media/tughra-mark-gold.svg" alt="" className="w-[34%] opacity-30" />
          <span className="font-display text-[clamp(20px,4vw,40px)] font-medium tracking-[0.2em] text-gold/60">{initials(vision.name)}</span>
        </div>
        {vision.photo && (
          <img
            src={vision.photo}
            alt={`${vision.name}, ${vision.role}`}
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
    </div>
  )
}

/** Name and role, with a short gold rule. */
function Signature({ vision, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-8 shrink-0 bg-gold/70" />
      <div>
        <p className="font-display text-[15px] font-semibold leading-tight text-ink compact:text-[14px]">{vision.name}</p>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">{vision.role}</p>
      </div>
    </div>
  )
}

/** All the paragraphs at once: the first as a larger opening, the rest as body text. */
function Paragraphs({ vision, lead, body }) {
  return (
    <div className="flex flex-col gap-[1.1em]">
      {vision.paragraphs.map((p, i) => (
        <p key={i} className={i === 0 ? `${lead} font-display font-normal text-ink/95` : `${body} text-muted`}>
          {i === 0 && <span aria-hidden="true" className="mr-1 align-[-0.28em] font-display text-[2.3em] leading-[0.5] text-gold/60">“</span>}
          <Brand text={p} />
        </p>
      ))}
    </div>
  )
}

export default function Vision() {
  const isDesktop = useIsDesktop()
  const isRoomy = useIsRoomy()
  const isLand = useIsLandscapePhone()
  const [params, setParams] = useSearchParams()
  const active = VISIONS.find((v) => v.id === params.get('by')) ?? VISIONS[0]
  const root = useRef(null)
  const pager = useRef(null)
  const [page, setPage] = useState(0)

  // Phones and short screens swipe through the paragraphs one at a time, so the page never scrolls.
  const paged = !isDesktop && !isRoomy

  const choose = (id) => {
    const next = new URLSearchParams(params)
    next.set('by', id)
    setParams(next, { replace: true })
    setPage(0)
  }

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.vi-in', { autoAlpha: 0, y: 18, duration: 0.85, stagger: 0.08, ease: 'power3.out' })
    },
    { scope: root },
  )

  // Switching between the architect and the interior designers: the new words rise in.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    pager.current?.scrollTo({ left: 0 })
    if (prefersReducedMotion() || !root.current) return
    gsap.fromTo(root.current.querySelectorAll('.vi-swap'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.07, ease: 'power3.out' })
  }, [active.id])

  const tabs = (size, className = '') => <Segmented label="Whose vision" options={TABS} value={active.id} onChange={choose} size={size} className={`vi-in bg-white/5 ${className}`} />

  const rule = <span className="vi-in block h-px w-14 bg-gold/70" />

  // One paragraph per swipeable page, with dots underneath.
  const slides = (textClass) => (
    <>
      <div
        ref={pager}
        onScroll={(e) => setPage(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="vi-in vi-swap flex min-h-0 flex-1 snap-x snap-mandatory items-center overflow-x-auto [scrollbar-width:none]"
        aria-label={`${active.heading}, swipe for more`}
      >
        {active.paragraphs.map((p, i) => (
          <p key={i} className={`w-full shrink-0 snap-start pr-1 ${textClass} ${i === 0 ? 'text-ink/95' : 'text-muted'}`}>
            {i === 0 && <span aria-hidden="true" className="mr-1 align-[-0.25em] font-display text-[2.2em] leading-[0.5] text-gold/60">“</span>}
            <Brand text={p} />
          </p>
        ))}
      </div>
      <div className="vi-in flex shrink-0 items-center justify-center gap-2 pt-2">
        {active.paragraphs.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Page ${i + 1} of ${active.paragraphs.length}`}
            aria-current={page === i}
            onClick={() => pager.current?.scrollTo({ left: i * pager.current.clientWidth, behavior: 'smooth' })}
            className={`h-1.5 rounded-full transition-all duration-300 ${page === i ? 'w-6 bg-gold' : 'w-1.5 bg-ink/25'}`}
          />
        ))}
      </div>
    </>
  )

  let layout
  if (isDesktop) {
    // Portrait on the left, words on the right. Type scales with the screen's height so it all fits.
    layout = (
      <div className="absolute inset-x-0 bottom-10 top-[88px] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center [@media(max-height:650px)]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-[clamp(2rem,5vw,6rem)] px-[clamp(1.5rem,5vw,6rem)]">
        <div className="vi-in vi-swap flex h-full items-center justify-center">
          <PortraitFrame key={active.id} vision={active} className="w-[min(100%,calc((100vh-10.5rem)*0.8),30rem)]" />
        </div>
        <div className="flex min-w-0 flex-col justify-center">
          <p className="vi-in eyebrow">The Vision</p>
          {tabs('md', 'mt-3 self-start')}
          <h1 className="vi-in vi-swap mt-[clamp(0.75rem,2.6vh,1.75rem)] font-display text-[clamp(26px,5.2vh,50px)] font-semibold leading-[1.08] tracking-[-0.01em]">{active.heading}</h1>
          <div className="mt-[clamp(0.5rem,1.6vh,1rem)]">{rule}</div>
          <div className="vi-in vi-swap mt-[clamp(0.75rem,2.6vh,1.75rem)] max-w-[44rem] text-[clamp(13px,1.9vh,17px)] leading-[1.7] [@media(max-height:650px)]:leading-[1.5]">
            <Paragraphs vision={active} lead="text-[1.28em] leading-[1.55] [@media(max-height:650px)]:text-[1.12em] [@media(max-height:650px)]:leading-[1.45]" body="" />
          </div>
          <Signature vision={active} className="vi-in vi-swap mt-[clamp(0.75rem,2.6vh,1.75rem)]" />
        </div>
      </div>
    )
  } else if (isLand) {
    // Sideways phone: the portrait on the left, the words and tabs on the right.
    layout = (
      <div className="absolute inset-x-0 bottom-[var(--nav-h)] top-0 flex gap-5 px-5 pb-1.5 pt-[calc(max(0.375rem,env(safe-area-inset-top))+2.75rem)]">
        <div className="vi-in vi-swap flex w-[26%] shrink-0 flex-col items-center justify-center gap-2">
          <PortraitFrame key={active.id} vision={active} className="h-[min(100%,10.5rem)]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between gap-3">
            <h1 className="vi-in vi-swap font-display text-[16px] font-semibold leading-tight">{active.heading}</h1>
            {tabs('sm', 'shrink-0')}
          </div>
          {slides('text-[12px] leading-[1.5]')}
          <Signature vision={active} className="vi-in vi-swap shrink-0" />
        </div>
      </div>
    )
  } else {
    // Upright phone or tablet.
    layout = (
      <div className="absolute inset-x-0 bottom-[var(--nav-h)] top-0 flex flex-col px-5 pb-4 pt-[calc(max(0.5rem,env(safe-area-inset-top))+3.75rem)] phablet:px-8 md:px-14 md:pt-16">
        <div className="flex shrink-0 justify-center">{tabs('sm')}</div>
        <div className="mt-[clamp(0.75rem,2.5vh,1.5rem)] flex shrink-0 items-center gap-4 md:gap-7">
          <div className="vi-in vi-swap shrink-0">
            <PortraitFrame key={active.id} vision={active} className="w-[76px] xs:w-[88px] md:w-[170px]" />
          </div>
          <div className="min-w-0">
            <p className="vi-in eyebrow md:text-[12px]">The Vision</p>
            <h1 className="vi-in vi-swap mt-1 font-display text-[20px] font-semibold leading-[1.12] xs:text-[23px] md:text-[34px]">{active.heading}</h1>
            <Signature vision={active} className="vi-in vi-swap mt-2 md:mt-4" />
          </div>
        </div>
        <div className="mt-[clamp(0.75rem,2.5vh,1.5rem)] flex min-h-0 flex-1 flex-col">
          {paged ? (
            slides('text-[clamp(14px,2.05vh,19px)] leading-[1.65] compact:leading-[1.55]')
          ) : (
            <div className="vi-in vi-swap flex min-h-0 flex-1 flex-col justify-center text-[17px] leading-[1.75]">
              {rule}
              <div className="mt-5">
                <Paragraphs vision={active} lead="text-[1.22em] leading-[1.6]" body="" />
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div ref={root} className="absolute inset-0 overflow-hidden">
      <Backdrop />
      {!isDesktop && <MobileHeader />}
      {layout}
    </div>
  )
}
