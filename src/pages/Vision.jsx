import { Fragment, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { VISIONS } from '../data/vision'
import { prefersReducedMotion, useIsDesktop, useIsLandscapePhone, useIsRoomy } from '../lib/hooks'
import { MobileHeader } from '../components/MobileNav'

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

/** The shape (width over height) of the portrait frame, the same for everyone. */
const BOX = 4 / 5

/**
 * One portrait, shown whole inside the frame. A cut-out stands at the foot of the frame on its
 * warm glow; any other photo is fitted inside, with a soft blurred copy of it filling the rest of
 * the frame. Until the photo has loaded there is a soft shimmering placeholder (the gold seal and
 * the person's initials).
 */
function Portrait({ vision, shown }) {
  const [loaded, setLoaded] = useState(false)
  const { photo, cutout } = vision
  return (
    <div
      aria-hidden={!shown}
      className={`${loaded ? '' : 'ph-sweep'} absolute inset-0 overflow-hidden rounded-[4px] transition-opacity duration-700 ease-[var(--ease-silk)] motion-reduce:transition-none ${shown ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-[6%] transition-opacity duration-700 ${loaded ? 'opacity-0' : 'opacity-100'}`}>
        <img src="/media/tughra-mark-gold.svg" alt="" className="w-[34%] opacity-30" />
        <span className="font-display text-[clamp(16px,3.4vh,36px)] font-medium tracking-[0.2em] text-gold/60">{initials(vision.name)}</span>
      </div>
      {photo && !cutout && (
        <img src={photo} alt="" aria-hidden="true" draggable={false} className={`absolute inset-0 h-full w-full scale-110 object-cover blur-xl transition-opacity duration-700 ${loaded ? 'opacity-50' : 'opacity-0'}`} />
      )}
      {photo && (
        <img
          src={photo}
          alt={`${vision.name}, ${vision.role}`}
          draggable={false}
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${cutout ? 'object-bottom' : ''} ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}

/**
 * The portrait frame: one fixed shape and size, with a thin gold border and softly rounded
 * corners. Both portraits sit inside it, the chosen one showing; switching crossfades the photos
 * while the frame stays exactly as it is.
 */
function Portraits({ active, className = '' }) {
  return (
    <div className={`relative rounded-[5px] border border-gold/40 bg-bg p-1 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.85)] md:p-1.5 ${className}`} style={{ aspectRatio: BOX }}>
      <div className="relative h-full w-full overflow-hidden rounded-[4px] bg-gradient-to-b from-[#33271c] via-[#221a14] to-[#17110e]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgb(212_168_90/0.22),transparent_65%)]" />
        {VISIONS.map((v) => (
          <Portrait key={v.id} vision={v} shown={v.id === active.id} />
        ))}
      </div>
    </div>
  )
}

/** One dot per person, the current one drawn long. Each dot shows that person's words. */
function Dots({ active, onChoose, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {VISIONS.map((v) => {
        const on = v.id === active.id
        return (
          <button key={v.id} type="button" aria-label={v.heading} aria-current={on} onClick={() => onChoose(v.id)} className="p-1.5">
            <span className={`block h-1.5 rounded-full transition-all duration-300 ${on ? 'w-6 bg-gold' : 'w-1.5 bg-ink/30 hover:bg-ink/60'}`} />
          </button>
        )
      })}
    </div>
  )
}

/**
 * Name and role, led by the practice's round seal when there is one, or else a short gold rule.
 * `firm` adds the practice's name after the role.
 */
function Signature({ vision, className = '', firm = false }) {
  const { logo } = vision
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {logo ? (
        <img src={logo.src} alt={logo.alt} className={`shrink-0 rounded-full ring-1 ring-gold/50 ring-offset-2 ring-offset-bg ${firm ? 'size-11' : 'size-9'}`} />
      ) : (
        <span className="h-px w-8 shrink-0 bg-gold/70" />
      )}
      <div>
        <p className="font-display text-[15px] font-semibold leading-tight text-ink compact:text-[14px]">{vision.name}</p>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
          {vision.role}
          {firm && logo && <span className="text-ink/50"> · {logo.alt}</span>}
        </p>
      </div>
    </div>
  )
}

/** All the paragraphs at once: the first as a larger opening, the rest as body text. */
function Paragraphs({ vision, lead }) {
  return (
    <div className="flex flex-col gap-[1.1em]">
      {vision.paragraphs.map((p, i) => (
        <p key={i} className={i === 0 ? `${lead} font-display font-normal text-ink/95` : 'text-muted'}>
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
  const index = VISIONS.indexOf(active)
  const step = (dir) => choose(VISIONS[(index + dir + VISIONS.length) % VISIONS.length].id)

  // A tap or click anywhere on the page goes on to the next person; a swipe goes forward (to the
  // left) or back (to the right). Buttons and links keep their own clicks, and the paragraph
  // pager on phones keeps its own swipes.
  const gesture = useRef(null)
  const surface = {
    onPointerDown: (e) => {
      gesture.current = e.target.closest('a, button, [data-pager]') ? null : { x: e.clientX, y: e.clientY }
    },
    onPointerUp: (e) => {
      const g = gesture.current
      gesture.current = null
      if (!g) return
      const dx = e.clientX - g.x
      const dy = e.clientY - g.y
      if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
      else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) step(1)
    },
    onPointerCancel: () => (gesture.current = null),
  }

  // The arrow keys step through them too.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.vi-in', { autoAlpha: 0, y: 18, duration: 0.85, stagger: 0.08, ease: 'power3.out' })
    },
    { scope: root },
  )

  // Switching between the architect and the interior designers: the new words rise in, while
  // the portraits crossfade.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    pager.current?.scrollTo({ left: 0 })
    if (prefersReducedMotion() || !root.current) return
    gsap.fromTo(
      root.current.querySelectorAll('.vi-swap'),
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out', clearProps: 'opacity,transform' },
    )
  }, [active.id])

  // Both people's words are laid out in the same place, only the chosen one showing, so the
  // block is always as tall as the longer one and the page holds still when switching.
  // `render(vision, swap)` draws one; `swap` marks the parts that rise in when it is chosen.
  const stack = (render, className = '') => (
    <div className={`grid ${className}`}>
      {VISIONS.map((v) => {
        const on = v.id === active.id
        return (
          <div key={v.id} aria-hidden={!on} className={`flex min-w-0 flex-col [grid-area:1/1] ${on ? '' : 'invisible'}`}>
            {render(v, on ? 'vi-swap' : '')}
          </div>
        )
      })}
    </div>
  )

  const portraits = (className) => <Portraits active={active} className={className} />
  const dots = (className = '') => <Dots active={active} onChoose={choose} className={`vi-in ${className}`} />
  const counter = (
    <span className="font-display text-[12px] font-medium tabular-nums tracking-[0.2em] text-ink/45">
      <span className="text-gold">{String(index + 1).padStart(2, '0')}</span> / {String(VISIONS.length).padStart(2, '0')}
    </span>
  )

  const rule = <span className="block h-px w-14 bg-gold/70" />

  // One paragraph per swipeable page, with dots underneath.
  const slides = (textClass) => (
    <>
      <div
        ref={pager}
        data-pager
        onScroll={(e) => setPage(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="vi-in vi-swap flex min-h-0 flex-1 snap-x snap-mandatory items-center overflow-x-auto [scrollbar-width:none]"
        aria-label={`${active.heading}, swipe for more`}
      >
        {active.paragraphs.map((p, i) => (
          <p key={i} className={`w-full shrink-0 snap-start pr-1 ${textClass} ${i === 0 ? 'text-ink/95' : 'text-muted'}`}>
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
            className={`h-1 rounded-full transition-all duration-300 ${page === i ? 'w-5 bg-ink/70' : 'w-1 bg-ink/25'}`}
          />
        ))}
      </div>
    </>
  )

  let layout
  if (isDesktop) {
    // Portrait on the left, words on the right, centred together as one composition. Both
    // portraits share one frame, so nothing moves when switching. Type scales with the
    // screen's height so it all fits.
    layout = (
      <div className="absolute inset-x-0 bottom-10 top-[88px] flex items-center justify-center px-[clamp(1.5rem,5vw,6rem)]">
        <div {...surface} className="grid w-full max-w-[80rem] cursor-pointer select-none grid-cols-[auto_minmax(0,1fr)] items-center gap-[clamp(3rem,6vw,7rem)]">
          <div className="flex flex-col items-center gap-[clamp(0.75rem,2.5vh,1.5rem)]">
            <div className="vi-in">{portraits('w-[min(30vw,calc((100vh-17rem)*0.8),28rem)]')}</div>
            {dots()}
          </div>
          <div className="flex min-w-0 max-w-[44rem] flex-col justify-center">
            <div className="vi-in flex items-center gap-4">
              <p className="eyebrow">The Vision</p>
              <span className="h-px flex-1 bg-white/10" />
              {counter}
            </div>
            {stack(
              (v, swap) => (
                <>
                  <h1 className={`${swap} mt-[clamp(0.9rem,2.6vh,1.6rem)] font-display text-[clamp(26px,4.8vh,46px)] font-semibold leading-[1.08] tracking-[-0.01em]`}>{v.heading}</h1>
                  <div className={`${swap} mt-[clamp(1rem,3vh,2rem)] text-[clamp(13px,1.85vh,16.5px)] leading-[1.75] [@media(max-height:650px)]:leading-[1.5]`}>
                    <Paragraphs vision={v} lead="text-[1.25em] leading-[1.55] [@media(max-height:650px)]:text-[1.1em] [@media(max-height:650px)]:leading-[1.45]" />
                  </div>
                  <Signature vision={v} firm className={`${swap} mt-[clamp(1rem,3vh,2rem)] border-t border-white/10 pt-[clamp(0.75rem,2.2vh,1.4rem)]`} />
                </>
              ),
              'vi-in',
            )}
          </div>
        </div>
      </div>
    )
  } else if (isLand) {
    // Sideways phone: the portrait on the left, the words on the right.
    layout = (
      <div {...surface} className="absolute inset-x-0 bottom-[var(--nav-h)] top-0 flex touch-pan-y select-none gap-5 px-5 pb-1.5 pt-[calc(max(0.375rem,env(safe-area-inset-top))+2.75rem)]">
        <div className="flex w-[26%] shrink-0 flex-col items-center justify-center gap-1">
          <div className="vi-in h-[min(100%,10rem)]">{portraits('h-full')}</div>
          {dots()}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          {stack((v, swap) => <h1 className={`${swap} font-display text-[16px] font-semibold leading-tight`}>{v.heading}</h1>, 'vi-in shrink-0')}
          {slides('text-[12px] leading-[1.5]')}
          {stack((v, swap) => <Signature vision={v} className={swap} />, 'vi-in shrink-0')}
        </div>
      </div>
    )
  } else {
    // Upright phone or tablet: the portrait beside the heading and name, the words below.
    layout = (
      <div
        {...surface}
        className="absolute inset-x-0 bottom-[var(--nav-h)] top-0 flex touch-pan-y select-none flex-col px-5 pb-4 pt-[calc(max(0.5rem,env(safe-area-inset-top))+3.75rem)] phablet:px-8 md:px-14 md:pt-16"
      >
        <div className="mt-[clamp(0.75rem,2.5vh,1.5rem)] flex shrink-0 items-center gap-4 md:gap-7">
          <div className="flex shrink-0 flex-col items-center gap-1 md:gap-2">
            <div className="vi-in">{portraits('w-[76px] xs:w-[88px] xs:[@media(min-height:780px)]:w-[108px] md:w-[clamp(170px,20vh,240px)]!')}</div>
            {dots()}
          </div>
          <div className="min-w-0">
            <p className="vi-in eyebrow md:text-[12px]">The Vision</p>
            {stack(
              (v, swap) => (
                <>
                  <h1 className={`${swap} mt-1 font-display text-[20px] font-semibold leading-[1.12] xs:text-[23px] md:text-[34px]`}>{v.heading}</h1>
                  <Signature vision={v} className={`${swap} mt-2 md:mt-4`} />
                </>
              ),
              'vi-in',
            )}
          </div>
        </div>
        <div className="mt-[clamp(0.75rem,2.5vh,1.5rem)] flex min-h-0 flex-1 flex-col">
          {paged ? (
            slides('text-[clamp(14px,2.05vh,19px)] leading-[1.65] compact:leading-[1.55]')
          ) : (
            <div className="vi-in flex min-h-0 flex-1 flex-col justify-center text-[17px] leading-[1.75]">
              {rule}
              {stack((v, swap) => (
                <div className={`${swap} mt-5`}>
                  <Paragraphs vision={v} lead="text-[1.22em] leading-[1.6]" />
                </div>
              ))}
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
