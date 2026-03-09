import { useState } from 'react'

interface TelegramButtonProps {
  onAuth: (user: TelegramUser) => void
  botToken?: string
}

interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  photo_url?: string
  auth_date: number
  hash: string
}

export default function TelegramButton({ onAuth, botToken }: TelegramButtonProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTelegramAuth = () => {
    // @ts-ignore - Telegram widget injects this
    if (window.TelegramLoginWidget) {
      // @ts-ignore
      window.TelegramLoginWidget.callback = async (user: TelegramUser) => {
        setLoading(true)
        try {
          // Send to backend for verification
          const response = await fetch('/api/auth/telegram', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user),
          })

          if (!response.ok) throw new Error('Auth failed')

          onAuth(user)
        } catch (err) {
          setError('Authentication failed. Please try again.')
        } finally {
          setLoading(false)
        }
      }
    }
  }

  return (
    <div className="space-y-3">
      <script
        async
        src="https://telegram.org/js/telegram-widget.js?21"
        data-telegram-login={botToken || 'YOUR_BOT_USERNAME'}
        data-size="large"
        data-auth-url="/api/auth/telegram"
        data-request-access="write"
        onLoad={handleTelegramAuth}
      />

      {error && (
        <p className="text-red-500 text-sm" role="alert">
          {error}
        </p>
      )}

      {loading && (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-charcoal border-t-transparent" />
        </div>
      )}
    </div>
  )
}
