import { useMemo, useState } from 'react'
import UserList from './UserList'

/**
 * @param {{ users: Array<Record<string, unknown>>; selectedId: string | null; onSelect: (id: string) => void }} props
 */
export default function Sidebar({ users, selectedId, onSelect }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return users
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q),
    )
  }, [users, query])

  return (
    <aside className="flex h-full min-h-0 w-full flex-col border-ll-border bg-ll-surface md:w-[320px] md:min-w-[280px] md:border-r">
      <div className="border-b border-ll-border p-3 md:p-4">
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people…"
            className="w-full rounded-xl border border-ll-border bg-ll-bg py-2.5 pl-10 pr-3 text-sm text-slate-100 placeholder:text-slate-500 transition hover:border-slate-600 focus:border-ll-accent/60 focus:outline-none focus:ring-1 focus:ring-ll-accent/40"
            autoComplete="off"
          />
        </div>
        {/* TODO: GET /api/users?q= — server-side search for large directories */}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-slate-500">
            No matches.
          </p>
        ) : (
          <UserList
            users={filtered}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        )}
      </div>
    </aside>
  )
}
