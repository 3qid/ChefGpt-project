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
      const response = await fetch('http://localhost:3000/api/user/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ email, password })
      })
      const json = await response.json()

      if (!response.ok) {
        setIsLoading(false)
        // التعامل مع صيغة الأخطاء القادمة من الـ Backend
        setError(json.errors ? Object.values(json.errors)[0] : json.error)
      }
      
      if (response.ok) {
        // توحيد هيكلة البيانات: ندمج الإيميل مع التوكن والـ ID المستلم
        const userData = { email, token: json.token, id: json.user }

        // حفظ البيانات في المتصفح فوراً 🔑
        localStorage.setItem('user', JSON.stringify(userData))

        // تحديث الـ Context العالمي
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