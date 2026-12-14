import { useState } from "react"
import { useLogin } from "../hooks/useLogin" // استدعاء الـ Hook المطور

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, error, isLoading } = useLogin() // تفكيك الدوال من الـ Hook

  const handleSubmit = async (e) => {
    e.preventDefault()
    // استدعاء دالة الدخول من الـ Hook مباشرة
    await login(email, password)
  }

  return (
    <form className="login" onSubmit={handleSubmit}>
      <h3>Log In</h3>
      
      <label>Email address:</label>
      <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} />
      
      <label>Password:</label>
      <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} />

      <button disabled={isLoading}>Log in</button>
      {error && <div className="error" style={{color: "red", marginTop: "10px"}}>{error}</div>}
    </form>
  )
}

export default Login