import { Fragment, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { VISIONS } from '../data/vision'
import { TUGHRA_LOGO } from '../data/logoPaths'
import { prefersReducedMotion, useIsDesktop, useIsLandscapePhone, useIsRoomy } from '../lib/hooks'
import { MobileHeader } from '../components/MobileNav'

/** Text with the project's name (TUGHRA, or TUGHRA ROYALE) picked out in gold. */
function Brand({ text }) {
  return text.split(/(TUGHRA(?: ROYALE)?)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="font-semibold tracking-[0.04em] text-gold-soft">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

/**
 * How much to shrink the words on large screens so that a longer piece still fits beside the
 * portrait: nothing for the usual length, down to 82% for the longest.
 */
const fit = (vision) => Math.min(1, Math.max(0.82, 960 / vision.paragraphs.join(' ').length))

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
 * the frame. An `emblem` shows the Tughra Royale logo: the gold seal over the name. A `card`
 * shows the person's name, written large, with their practice under it.
 * Without a photo,
 * or until it has loaded (with a soft shimmer), there is the gold seal, faint, over the person's
 * initials.
 */
function Portrait({ vision, shown }) {
  const [loaded, setLoaded] = useState(false)
  const { photo, cutout, emblem, card } = vision
  const waiting = photo && !loaded
  return (
    <div
      aria-hidden={!shown}
      className={`${waiting ? 'ph-sweep' : ''} absolute inset-0 overflow-hidden rounded-[4px] transition-opacity duration-700 ease-[var(--ease-silk)] motion-reduce:transition-none ${shown ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      {emblem ? (
        <div className="@container absolute inset-0 flex flex-col items-center justify-center gap-[5%]">
          <svg viewBox={TUGHRA_LOGO.viewBox} role="img" aria-label="Tughra Royale" className="w-[58%] drop-shadow-[0_8px_30px_rgb(212_168_90/0.3)]">
            <path d={TUGHRA_LOGO.mark} fill="#d4a85a" fillRule="evenodd" />
            <path d={TUGHRA_LOGO.word} fill="#f5f0e8" fillRule="evenodd" />
          </svg>
          {/* Sized to the frame; left out where the frame is too small to read it. */}
          <span className="text-[2.6cqw] font-semibold uppercase tracking-[0.32em] text-gold/80 @max-[10rem]:hidden">Mumbai Central</span>
        </div>
      ) : card ? (
        <div className="@container absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="font-display text-[14cqw] font-medium leading-[1.05] tracking-[-0.01em] text-ink">
            {vision.name.split(' ').map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </p>
          <span className="mt-[7%] block h-px w-[16%] bg-gold/70" />
          <p className="mt-[6%] text-[3cqw] font-semibold uppercase tracking-[0.32em] text-gold/85 @max-[10rem]:hidden">{vision.firm}</p>
        </div>
      ) : (
        <div className={`absolute inset-0 flex flex-col items-center justify-center gap-[6%] transition-opacity duration-700 ${photo && loaded ? 'opacity-0' : 'opacity-100'}`}>
          <img src="/media/tughra-mark-gold.svg" alt="" className="w-[34%] opacity-30" />
          <span className="font-display text-[clamp(16px,3.4vh,36px)] font-medium tracking-[0.2em] text-gold/60">{initials(vision.name)}</span>
        </div>
      )}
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

/** One dot per piece, the current one drawn long. Each dot shows that piece. */
function Dots({ active, onChoose, className = '' }) {
  return (
    <div data-dots className={`flex items-center justify-center gap-1 ${className}`}>
      {VISIONS.map((v) => {
        const on = v.id === active.id
        return (
          <button key={v.id} type="button" aria-label={v.heading} aria-current={on} onClick={() => onChoose(v.id)} className="rounded-full p-1.5">
            <span className={`block h-1.5 rounded-full transition-all duration-300 ${on ? 'w-6 bg-gold' : 'w-1.5 bg-ink/30 hover:bg-ink/60'}`} />
          </button>
        )
      })}
    </div>
  )
}

/**
 * Name and role, led by a round seal: the practice's logo, or its initials in gold, or (for the
 * story of the name) the gold Tughra. With none of those, a short gold rule. `firm` adds the
 * practice's name after the role.
 */
function Signature({ vision, className = '', firm = false }) {
  const { logo, emblem } = vision
  const practice = vision.firm ?? logo?.alt
  const seal = `shrink-0 rounded-full ring-1 ring-gold/50 ring-offset-2 ring-offset-bg ${firm ? 'size-11' : 'size-9'}`
  const plain = `${seal} flex items-center justify-center bg-gradient-to-b from-[#3a2c1f] to-[#1d1611]`
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {logo ? (
        <img src={logo.src} alt={logo.alt} className={seal} />
      ) : emblem ? (
        <span className={plain}>
          <img src="/media/tughra-mark-gold.svg" alt="" className="w-[72%]" />
        </span>
      ) : practice ? (
        <span aria-hidden="true" className={`${plain} font-display font-semibold tracking-[0.04em] text-gold ${firm ? 'text-[14px]' : 'text-[12px]'}`}>
          {practice.split(' ')[0]}
        </span>
      ) : (
        <span className="h-px w-8 shrink-0 bg-gold/70" />
      )}
      <div>
        <p className="font-display text-[15px] font-semibold leading-tight text-ink compact:text-[14px]">{vision.name}</p>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
          {vision.role}
          {firm && practice && <span className="text-ink/50"> · {practice}</span>}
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
  const words = useRef(null)

  const choose = (id) => {
    const next = new URLSearchParams(params)
    next.set('by', id)
    setParams(next, { replace: true })
  }
  const index = VISIONS.indexOf(active)
  // Which way the last switch went: forward (1) or back (-1). On phones the new piece's words
  // slide in from that side, like turning a page.
  const direction = useRef(1)
  const step = (dir) => {
    direction.current = dir
    choose(VISIONS[(index + dir + VISIONS.length) % VISIONS.length].id)
  }

  // A tap or click anywhere on the page goes on to the next piece; a swipe goes forward (to the
  // left) or back (to the right). Buttons and links keep their own clicks.
  const gesture = useRef(null)
  const surface = {
    onPointerDown: (e) => {
      gesture.current = e.target.closest('a, button') ? null : { x: e.clientX, y: e.clientY }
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
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      // A dot clicked earlier keeps the focus, and its ring would stay on the old dot.
      if (document.activeElement?.closest('[data-dots]')) document.activeElement.blur()
      step(e.key === 'ArrowRight' ? 1 : -1)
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

  // Switching to another piece: the new words rise in (on phones and tablets, slide in from the
  // side they were swiped from), while the portraits crossfade.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    words.current?.scrollTo({ top: 0 })
    if (prefersReducedMotion() || !root.current) return
    gsap.fromTo(
      root.current.querySelectorAll('.vi-swap'),
      window.matchMedia('(min-width: 1024px)').matches ? { opacity: 0, y: 14 } : { opacity: 0, x: direction.current * 48 },
      { opacity: 1, x: 0, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', clearProps: 'opacity,transform' },
    )
    direction.current = 1
  }, [active.id])

  // All the pieces are laid out in the same place, only the chosen one showing, so the block is
  // always as tall as the longest one and the page holds still when switching.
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
  const dots = (className = '') => (
    <Dots
      active={active}
      onChoose={(id) => {
        direction.current = VISIONS.findIndex((v) => v.id === id) > index ? 1 : -1
        choose(id)
      }}
      className={`vi-in ${className}`}
    />
  )
  const counter = (
    <span className="font-display text-[12px] font-medium tabular-nums tracking-[0.2em] text-ink/45">
      <span className="text-gold">{String(index + 1).padStart(2, '0')}</span> / {String(VISIONS.length).padStart(2, '0')}
    </span>
  )

  const rule = <span className="block h-px w-14 bg-gold/70" />

  // On phones and tablets, all of the words together below the portrait, sized to the screen's
  // height so they fit on it. Where they cannot (the longer pieces, and the smallest screens)
  // they scroll up and down; a sideways swipe over them still goes to the next piece
  // (`touch-pan-y`). The space is a fixed height, so only the chosen piece is laid out in it.
  const allWords = (textClass, lead) => (
    <div ref={words} className="vi-in scroll-thin min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain">
      <div className="flex min-h-full flex-col justify-center py-1">
        {rule}
        <div key={active.id} className={`vi-swap mt-[clamp(0.6rem,1.8vh,1.25rem)] ${textClass}`}>
          <Paragraphs vision={active} lead={lead} />
        </div>
      </div>
    </div>
  )

  let layout
  if (isDesktop) {
    // Portrait on the left, words on the right, centred together as one composition. All the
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
                  <div
                    style={{ '--fit': fit(v) }}
                    className={`${swap} mt-[clamp(1rem,3vh,2rem)] text-[length:max(12.5px,calc(clamp(13px,1.85vh,16.5px)*var(--fit)))] leading-[1.75] [@media(max-height:650px)]:leading-[1.5]`}
                  >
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
          <div className="mt-1.5 flex min-h-0 flex-1 flex-col">{allWords('text-[12px] leading-[1.5]', 'text-[1.06em]')}</div>
          {stack((v, swap) => <Signature vision={v} className={swap} />, 'vi-in mt-1.5 shrink-0')}
        </div>
      </div>
    )
  } else {
    // Upright phone or tablet: the portrait beside the heading and name, the words below.
    layout = (
      <div
        {...surface}
        className="absolute inset-x-0 bottom-[var(--nav-h)] top-0 flex touch-pan-y select-none flex-col px-5 pb-3 pt-[calc(max(0.5rem,env(safe-area-inset-top))+3.75rem)] phablet:px-8 md:px-14 md:pt-16"
      >
        <div className="mt-[clamp(0.25rem,1.5vh,1.5rem)] flex shrink-0 items-center gap-4 md:gap-7">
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
        <div className="mt-[clamp(0.5rem,2vh,1.5rem)] flex min-h-0 flex-1 flex-col">
          {isRoomy
            ? allWords('text-[17px] leading-[1.75]', 'text-[1.22em] leading-[1.6]')
            : allWords('text-[clamp(12px,1.55vh,15.5px)] leading-[1.55]', 'text-[1.06em] leading-[1.45]')}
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
