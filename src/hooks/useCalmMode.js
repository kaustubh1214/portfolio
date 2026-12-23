import { useSyncExternalStore } from 'react'

// Visitors who turn motion off, and screens too short to pin a scene on,
// get the ordinary scrolling page.
const QUERY = '(prefers-reduced-motion: reduce), (max-height: 559px)'

const subscribe = (onChange) => {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

export const useCalmMode = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches)
