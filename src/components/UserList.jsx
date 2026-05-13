/**
 * @typedef {{ id: string; name: string; username: string; avatarColor: string; online: boolean; unreadCount: number; lastPreview: string; lastAt: string }} UserRow
 * @param {{ users: UserRow[]; selectedId: string | null; onSelect: (id: string) => void }} props
 */
export default function UserList({ users, selectedId, onSelect }) {
  function formatRelative(iso) {
    try {
      const d = new Date(iso)
      const now = new Date()
      const sameDay =
        d.getDate() === now.getDate() &&
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      if (sameDay) {
        return new Intl.DateTimeFormat(undefined, {
          hour: 'numeric',
          minute: '2-digit',
        }).format(d)
      }
      return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
      }).format(d)
    } catch {
      return ''
    }
  }

  return (
    <ul className="flex flex-col gap-0.5 p-2" role="list">
      {users.map((u) => {
        const active = u.id === selectedId
        return (
          <li key={u.id}>
            <button
              type="button"
              onClick={() => onSelect(u.id)}
              className={`group flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-ll-surface-hover ${
                active ? 'bg-ll-surface-hover ring-1 ring-ll-accent/40' : ''
              }`}
            >
              <span className="relative shrink-0">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-white shadow-md ring-2 ring-ll-bg transition group-hover:ring-ll-border"
                  style={{ backgroundColor: u.avatarColor }}
                  aria-hidden
                >
                  {u.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
                <span
                  className={`absolute bottom-0 right-0 h-3 w-3 rounded-full ring-2 ring-ll-surface ${
                    u.online ? 'bg-ll-online' : 'bg-ll-offline'
                  }`}
                  title={u.online ? 'Online' : 'Offline'}
                  aria-label={u.online ? 'Online' : 'Offline'}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-medium text-slate-100">
                    {u.name}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-500 tabular-nums">
                    {formatRelative(u.lastAt)}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-2">
                  <span className="truncate text-[13px] text-slate-400">
                    {u.lastPreview}
                  </span>
                  {u.unreadCount > 0 ? (
                    <span className="inline-flex min-w-[1.25rem] shrink-0 items-center justify-center rounded-full bg-ll-accent px-1.5 py-0.5 text-[11px] font-semibold text-white shadow">
                      {u.unreadCount > 99 ? '99+' : u.unreadCount}
                    </span>
                  ) : null}
                </span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
