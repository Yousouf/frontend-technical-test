import { useCallback, useEffect, useState } from 'react'

export const useFetch = <T>(load: () => Promise<T>, refreshInterval: number) => {
  // undefined while loading
  const [data, setData] = useState<T>()
  const [hasError, setHasError] = useState(false)

  const refresh = useCallback(async () => {
    try {
      setData(await load())
      setHasError(false)
    } catch {
      setHasError(true)
    }
  }, [load])

  useEffect(() => {
    refresh()
    const timer = setInterval(() => {
      // no requests when the user is on another tab
      if (!document.hidden) refresh()
    }, refreshInterval)
    return () => clearInterval(timer)
  }, [refresh, refreshInterval])

  return { data, hasError, refresh }
}