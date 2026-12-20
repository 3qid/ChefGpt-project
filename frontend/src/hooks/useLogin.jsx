import { useState } from 'react'
import { useAuthContext } from './useAuthContext'

export const useLogin = () => {
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(null)
  const { dispatch } = useAuthContext()

  const login = async (email, password) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/user/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ email, password })
      })
      const json = await response.json()

      if (!response.ok) {
        setIsLoading(false)
        // ط§ظ„طھط¹ط§ظ…ظ„ ظ…ط¹ طµظٹط؛ط© ط§ظ„ط£ط®ط·ط§ط، ط§ظ„ظ‚ط§ط¯ظ…ط© ظ…ظ† ط§ظ„ظ€ Backend
        setError(json.errors ? Object.values(json.errors)[0] : json.error)
      }
      
      if (response.ok) {
        // طھظˆط­ظٹط¯ ظ‡ظٹظƒظ„ط© ط§ظ„ط¨ظٹط§ظ†ط§طھ: ظ†ط¯ظ…ط¬ ط§ظ„ط¥ظٹظ…ظٹظ„ ظ…ط¹ ط§ظ„طھظˆظƒظ† ظˆط§ظ„ظ€ ID ط§ظ„ظ…ط³طھظ„ظ…
        const userData = { email, token: json.token, id: json.user }

        // ط­ظپط¸ ط§ظ„ط¨ظٹط§ظ†ط§طھ ظپظٹ ط§ظ„ظ…طھطµظپط­ ظپظˆط±ط§ظ‹ ًں”‘
        localStorage.setItem('user', JSON.stringify(userData))

        // طھط­ط¯ظٹط« ط§ظ„ظ€ Context ط§ظ„ط¹ط§ظ„ظ…ظٹ
        dispatch({type: 'LOGIN', payload: userData})

        setIsLoading(false)
      }
    } catch (err) {
      setIsLoading(false)
      setError("Cannot connect to server")
    }
  }

  return { login, isLoading, error }
}

