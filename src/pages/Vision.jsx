import { useIsDesktop } from '../lib/hooks'
import { MobileHeader } from '../components/MobileNav'

/** The Vision page. A placeholder until its content is ready. */
export default function Vision() {
  const isDesktop = useIsDesktop()
  return (
    <div className="absolute inset-x-0 bottom-[var(--nav-h)] top-0 flex flex-col items-center justify-center px-6 text-center lg:bottom-0">
      {!isDesktop && <MobileHeader />}
      <p className="eyebrow">The Vision</p>
      <h1 className="mt-3 font-display text-[40px] font-semibold leading-none tracking-[-0.01em] md:text-[56px]">Coming Soon</h1>
    </div>
  )
}
