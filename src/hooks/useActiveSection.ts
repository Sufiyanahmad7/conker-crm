import { useState, useEffect, RefObject } from 'react'

export function useActiveSection(ids: string[], containerRef: RefObject<HTMLElement | null>): string {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const c = containerRef?.current
    if (!c) return
    const h = () => {
      let found = ids[0]
      for (const id of ids) {
        const el = c.querySelector<HTMLElement>(`#${id}`)
        if (el && c.scrollTop >= el.offsetTop - c.offsetTop - c.clientHeight * 0.45) found = id
      }
      setActive(found)
    }
    c.addEventListener('scroll', h, { passive: true })
    h()
    return () => c.removeEventListener('scroll', h)
  }, [ids, containerRef])
  return active
}
