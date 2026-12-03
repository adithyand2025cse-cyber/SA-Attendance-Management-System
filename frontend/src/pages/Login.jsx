import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'

export default function Login({ onSignIn }) {
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    onSignIn()
  }

  return <main className="login-page">
    <section className="login-card">
      <div className="login-kicker">ATTENDANCE MANAGEMENT</div>
      <h1>Welcome back</h1>
      <p className="login-intro">Sign in to continue to your workspace.</p>
      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email address</label>
        <div className="login-input-wrap"><Mail size={17} /><input id="email" type="email" placeholder="you@example.com" autoComplete="username" required /></div>
        <div className="password-label"><label htmlFor="password">Password</label><button type="button" className="forgot-button">Forgot password?</button></div>
        <div className="login-input-wrap"><LockKeyhole size={17} /><input id="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" autoComplete="current-password" required /><button className="password-toggle" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
        <label className="remember-row"><input type="checkbox" /> <span>Remember me</span></label>
        <button className="login-submit" type="submit">Sign in <ArrowRight size={17} /></button>
      </form>
      <p className="login-note">Sign-in is a front-end preview and is not connected to account authentication yet.</p>
    </section>
  </main>
}
