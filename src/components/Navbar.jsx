import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * @param {{
 *   variant: 'auth' | 'app'
 *   user?: { name: string; email: string; avatarColor: string }
 *   onSignOut?: () => void
 * }} props
 */
export default function Navbar({ variant, user, onSignOut }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-ll-border bg-ll-surface/95 px-4 backdrop-blur md:px-6">
      <Link
        to={variant === 'app' ? '/chat' : '/login'}
        className="group flex items-center gap-2 font-semibold tracking-tight text-slate-100 transition hover:text-white"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-ll-accent to-indigo-800 text-xs font-bold text-white shadow-md transition group-hover:shadow-lg">
          LL
        </span>
        <span className="text-lg">LinkLoop</span>
      </Link>

      {variant === 'auth' ? (
        <nav className="flex items-center gap-3 text-sm">
          <Link
            to="/login"
            className="rounded-lg px-3 py-2 text-slate-300 transition hover:bg-ll-surface-hover hover:text-white"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="rounded-lg bg-ll-accent px-3 py-2 font-medium text-white shadow transition hover:bg-ll-accent-hover"
          >
            Sign up
          </Link>
        </nav>
      ) : (
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 rounded-xl border border-transparent px-2 py-1.5 transition hover:border-ll-border hover:bg-ll-surface-hover"
            aria-expanded={open}
            aria-haspopup="menu"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: user?.avatarColor ?? '#5865f2' }}
            >
              {user?.name
                ? user.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()
                : 'LL'}
            </span>
            <span className="hidden max-w-[140px] truncate text-left text-sm font-medium text-slate-200 sm:block">
              {user?.name ?? 'Account'}
            </span>
            <svg
              className={`h-4 w-4 text-slate-400 transition ${open ? 'rotate-180' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {open ? (
            <div
              role="menu"
              className="absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-xl border border-ll-border bg-ll-surface py-1 shadow-2xl ring-1 ring-black/20"
            >
              <div className="border-b border-ll-border px-3 py-2">
                <p className="truncate text-sm font-medium text-slate-100">
                  {user?.name}
                </p>
                <p className="truncate text-xs text-slate-500">{user?.email}</p>
              </div>
              <button
                type="button"
                role="menuitem"
                className="flex w-full px-3 py-2 text-left text-sm text-slate-300 transition hover:bg-ll-surface-hover hover:text-white"
                onClick={() => {
                  setOpen(false)
                  // TODO: PATCH /api/me or open settings modal
                }}
              >
                Profile & settings
              </button>
              <button
                type="button"
                role="menuitem"
                className="flex w-full px-3 py-2 text-left text-sm text-slate-300 transition hover:bg-ll-surface-hover hover:text-white"
                onClick={() => {
                  setOpen(false)
                  // TODO: GET /api/notifications/preferences
                }}
              >
                Notifications
              </button>
              <div className="my-1 border-t border-ll-border" />
              <button
                type="button"
                role="menuitem"
                className="flex w-full px-3 py-2 text-left text-sm text-rose-300 transition hover:bg-ll-surface-hover hover:text-rose-200"
                onClick={() => {
                  setOpen(false)
                  onSignOut?.()
                  // TODO: POST /api/auth/logout — clear tokens / invalidate session
                }}
              >
                Sign out
              </button>
            </div>
          ) : null}
        </div>
      )}
    </header>
  )
}
