import type { ReactNode } from 'react'

// Native scrolling. The Lenis smooth-scroll hook (useSmoothScroll) is no longer
// applied; call it here again to bring the effect back.
export function SmoothScrollWrapper({ children }: { children: ReactNode }) {
  return <>{children}</>
}
