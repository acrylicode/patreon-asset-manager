import { useAuth } from './hooks/useAuth'
import { Navbar } from './components/Navbar'
import { PatreonDashboard } from './components/PatreonDashboard'
import { LoginButton } from './components/LoginButton'

function App() {
  const { user, loading, error, logout, accessDenied, creatorUrl } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    )
  }

  if (accessDenied) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
        <h1 className="text-2xl font-semibold tracking-tight">Support on Patreon to get access</h1>
        <a
          href={creatorUrl ?? 'https://www.patreon.com'}
          className="inline-flex items-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
        >
          Support on Patreon
        </a>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar user={user} onLogout={logout} />
      <main>
        {error && (
          <p className="mx-auto mt-4 max-w-4xl px-4 text-sm text-destructive">{error}</p>
        )}
        {user ? (
          <PatreonDashboard user={user} />
        ) : (
          <div className="flex flex-col items-center justify-center gap-6 py-32">
            <h1 className="text-4xl font-semibold tracking-tight">Tox Manager</h1>
            <p className="text-muted-foreground">
              See all your active Patreon memberships in one place.
            </p>
            <LoginButton />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
