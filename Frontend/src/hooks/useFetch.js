// src/hooks/useFetch.js
import { useEffect, useState, useCallback } from 'react'
import { toast } from 'sonner'

export const useFetch = (fetchFn, immediate = true) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError] = useState(null)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)

    try {
      const result = await fetchFn(...args)
      setData(result)
      return result
    } catch (err) {
      const errorMsg = err.message || 'An error occurred'
      setError(errorMsg)
      toast.error(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchFn])

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [execute, immediate])

  const refetch = useCallback(() => {
    return execute()
  }, [execute])

  return { data, loading, error, execute, refetch }
}

export default useFetch
