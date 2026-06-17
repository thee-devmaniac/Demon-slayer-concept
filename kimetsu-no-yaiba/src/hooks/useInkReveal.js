import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

/**
 * useInkReveal — returns a ref; when element enters view,
 * applies the ink-reveal clip-path animation class
 */
export function useInkReveal(threshold = 0.3) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: threshold })

  useEffect(() => {
    if (isInView && ref.current) {
      ref.current.style.animation = 'ink-reveal 0.9s cubic-bezier(0.77,0,0.175,1) forwards'
    }
  }, [isInView])

  return ref
}
