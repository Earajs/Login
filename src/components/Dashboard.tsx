import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [user, setUser] = useState<{ firstName?: string; username?: string } | null>(null)

  useEffect(() => {
    // Fetch user from token
    const token = localStorage.getItem('token')
    if (token) {
      // Decode JWT (in production, verify server-side)
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        setUser(payload)
      } catch {
        localStorage.removeItem('token')
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-pearl p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-charcoal mb-8">
          Dashboard
        </h1>

        {user && (
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-charcoal mb-4">
              Welcome, {user.firstName || user.username || 'User'}!
            </h2>
            <p className="text-charcoal-light">
              You are now securely logged in.
            </p>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold text-charcoal">Analytics</h3>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="text-3xl mb-2">⚙️</div>
            <h3 className="font-semibold text-charcoal">Settings</h3>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="text-3xl mb-2">🔔</div>
            <h3 className="font-semibold text-charcoal">Notifications</h3>
          </div>
        </div>
      </div>
    </div>
  )
}
