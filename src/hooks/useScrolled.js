import { useSyncExternalStore } from 'react'

// On past 24px and off again above 8px, so slow scrolling around one point doesn't flicker.
let scrolled = false

const read = () => {
  if (window.scrollY > 24) scrolled = true
  else if (window.scrollY < 8) scrolled = false
  return scrolled
}

const subscribe = (onChange) => {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

export default function useScrolled() {
  return useSyncExternalStore(subscribe, read, () => false)
}
