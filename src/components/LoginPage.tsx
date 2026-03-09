import { useState, useEffect } from 'react'
import ThreeDScene from './ThreeDScene'
import TelegramButton from './TelegramButton'

interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  photo_url?: string
}

export default function LoginPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [showEmailFallback, setShowEmailFallback] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    setIsLoaded(true)

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleTelegramAuth = (user: TelegramUser) => {
    console.log('Authenticated:', user)
    setIsAuthenticated(true)
    // Redirect to dashboard
    setTimeout(() => {
      window.location.href = '/dashboard'
    }, 1500)
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle email/password auth
    setIsAuthenticated(true)
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pearl">
        <ThreeDScene mousePosition={mousePosition} />
        <div className="text-center animate-fade-in">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-semibold text-charcoal">Welcome!</h2>
          <p className="text-charcoal-light mt-2">Redirecting to dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-pearl relative overflow-hidden">
      <ThreeDScene mousePosition={mousePosition} />

      {/* Login Card */}
      <div
        className={`
          relative z-10 w-full max-w-md mx-4
          bg-white/80 backdrop-blur-lg
          rounded-3xl shadow-2xl
          border border-white/50
          p-8
          transform transition-all duration-500
          ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
        `}
        style={{
          perspective: '1000px',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-charcoal mb-2">
            Welcome Back
          </h1>
          <p className="text-charcoal-light">
            Sign in to continue
          </p>
        </div>

        {/* Telegram Login */}
        <div className="mb-6">
          <TelegramButton onAuth={handleTelegramAuth} botToken="YOUR_BOT_TOKEN" />
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-charcoal-light bg-opacity-80">
              or
            </span>
          </div>
        </div>

        {/* Email Fallback */}
        {!showEmailFallback ? (
          <button
            onClick={() => setShowEmailFallback(true)}
            className="w-full py-3 px-4 text-charcoal-light hover:text-charcoal
              text-sm font-medium transition-colors
              focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2"
            aria-label="Use email instead"
          >
            Continue with email
          </button>
        ) : (
          <form onSubmit={handleEmailSubmit} className="space-y-4 animate-fade-in">
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl
                  bg-pearl border border-gray-200
                  text-charcoal placeholder-charcoal-light
                  focus:outline-none focus:ring-2 focus:ring-charcoal focus:border-transparent
                  transition-all"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl
                  bg-pearl border border-gray-200
                  text-charcoal placeholder-charcoal-light
                  focus:outline-none focus:ring-2 focus:ring-charcoal focus:border-transparent
                  transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4
                bg-charcoal text-pearl
                rounded-xl font-medium
                hover:bg-charcoal-light
                focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2
                active:scale-[0.98]
                transition-all"
            >
              Sign In
            </button>
          </form>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-charcoal-light mt-6">
          By continuing, you agree to our Terms of Service
        </p>
      </div>
    </div>
  )
}
