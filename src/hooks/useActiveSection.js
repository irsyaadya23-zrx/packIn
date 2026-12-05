import { useCallback, useEffect, useRef, useState } from 'react'

// Melacak section yang melewati garis ~40% viewport. Saat klik menu, observer
// dikunci sampai scroll selesai agar indikator langsung menuju tujuan.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const locked = useRef(false)
  const visible = useRef(null)
  const timer = useRef(0)

  const unlock = useCallback((sync) => {
    if (!locked.current) return
    locked.current = false
    clearTimeout(timer.current)
    if (sync) setActive(visible.current)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          visible.current = ids.includes(entry.target.id) ? entry.target.id : null
          if (!locked.current) setActive(visible.current)
        }
      },
      { rootMargin: '-40% 0px -59% 0px' },
    )
    for (const id of ['beranda', ...ids]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    const release = () => unlock(true)
    const events = ['scrollend', 'wheel', 'touchstart']
    events.forEach((name) => window.addEventListener(name, release, { passive: true }))
    return () => {
      observer.disconnect()
      events.forEach((name) => window.removeEventListener(name, release))
    }
  }, [ids, unlock])

  const select = useCallback((id) => {
    locked.current = true
    setActive(id)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => unlock(false), 1500)
  }, [unlock])

  return [active, select]
}
