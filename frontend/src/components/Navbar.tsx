import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'
import type { PatreonUser } from '../types/patreon'
import { LoginButton } from './LoginButton'

interface NavbarProps {
  user: PatreonUser | null
  onLogout: () => void
}

export function Navbar({ user, onLogout }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <span className="text-base font-semibold tracking-tight">Tox Manager</span>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{user.fullName}</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Logout"
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              Logout
            </button>
          </div>
        ) : (
          <LoginButton />
        )}
      </div>
    </header>
  )
}
