import { useAuth } from './hooks/useAuth'
import { LoginButton } from './components/LoginButton'
import { PatreonDashboard } from './components/PatreonDashboard'

function App() {
  const { user, loading, error, logout } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      {error && (
        <p className="text-red-500 mb-4 text-sm">{error}</p>
      )}
      {user ? (
        <PatreonDashboard user={user} onLogout={logout} />
      ) : (
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800">Tox Manager</h1>
          <LoginButton />
        </div>
      )}
    </main>
  )
}

export default App
