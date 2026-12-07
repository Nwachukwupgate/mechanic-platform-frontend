import { useEffect, useSyncExternalStore } from 'react'

/**
 * "scroll": pinned sections that play as the visitor scrolls (large screens with a mouse, motion allowed).
 * "static": normal page flow. Used on the server, on phones and touch screens, and when the visitor prefers
 * reduced motion. Same rules as the Upsworth v3 site.
 */
export type MotionMode = 'static' | 'scroll'

const queries = ['(min-width: 1024px)', '(min-height: 600px)', '(pointer: fine)', '(prefers-reduced-motion: no-preference)']

function subscribe(onChange: () => void) {
  const lists = queries.map((q) => window.matchMedia(q))
  lists.forEach((l) => l.addEventListener('change', onChange))
  return () => lists.forEach((l) => l.removeEventListener('change', onChange))
}

const readMode = (): MotionMode => (queries.every((q) => window.matchMedia(q).matches) ? 'scroll' : 'static')

export const useMotionMode = () => useSyncExternalStore<MotionMode>(subscribe, readMode, () => 'static')

const reduceQuery = '(prefers-reduced-motion: reduce)'
export const useReducedMotion = () =>
  useSyncExternalStore(
    (cb) => {
      const l = window.matchMedia(reduceQuery)
      l.addEventListener('change', cb)
      return () => l.removeEventListener('change', cb)
    },
    () => window.matchMedia(reduceQuery).matches,
    () => false,
  )

/**
 * Fade elements marked `data-reveal` into view as they scroll in. Watches the page for new elements too
 * (route changes, sections that swap layout on resize). The hidden starting state only applies once
 * JavaScript runs (the `js` class on <html>), so prerendered pages stay readable without it.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const scan = () => Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in):not([data-watched])'))
    if (!('IntersectionObserver' in window)) {
      const showAll = () => scan().forEach((el) => el.classList.add('is-in'))
      showAll()
      const mo = new MutationObserver(showAll)
      mo.observe(document.body, { childList: true, subtree: true })
      return () => mo.disconnect()
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const watch = () =>
      scan().forEach((el) => {
        el.setAttribute('data-watched', '')
        io.observe(el)
      })
    watch()
    const mo = new MutationObserver(watch)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])
}
