import { useState, useEffect, RefObject } from 'react'

export function useScrolled(ref: RefObject<HTMLElement | null>, threshold = 20): boolean {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const el = ref?.current
    if (!el) return
    const h = () => setScrolled(el.scrollTop > threshold)
    el.addEventListener('scroll', h, { passive: true })
    return () => el.removeEventListener('scroll', h)
  }, [ref, threshold])
  return scrolled
}
