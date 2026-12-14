import { useCallback, useSyncExternalStore } from 'react'

const mobile = window.matchMedia('(max-width: 45em)')
const compactHeader = window.matchMedia('(width < 70em)')

function useMediaQuery(query: MediaQueryList) {
  const subscribe = useCallback(
    (notify: () => void) => {
      query.addEventListener('change', notify)
      return () => query.removeEventListener('change', notify)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => query.matches)
}

export function useMobile() {
  return useMediaQuery(mobile)
}

export function useCompactHeader() {
  return useMediaQuery(compactHeader)
}
