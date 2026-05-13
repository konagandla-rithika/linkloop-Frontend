import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import MessageInput from './MessageInput'

/**
 * @param {{
 *   user: { id: string; name: string; username: string; avatarColor: string; online: boolean } | null
 *   messages: Array<{ id: string; senderId: string; text: string; sentAt: string }>
 *   isTyping: boolean
 *   onSend: (text: string) => void
 *   onBack?: () => void
 * }} props
 */
export default function ChatWindow({
  user,
  messages,
  isTyping,
  onSend,
  onBack,
}) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, user?.id])

  if (!user) {
    return (
      <section className="flex flex-1 flex-col items-center justify-center bg-ll-bg px-6 text-center">
        <div className="max-w-sm rounded-2xl border border-ll-border bg-ll-surface/60 p-8 shadow-xl backdrop-blur">
          <div
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-ll-accent/20 text-2xl font-bold text-ll-accent"
            aria-hidden
          >
            LL
          </div>
          <h2 className="text-lg font-semibold text-slate-100">
            Welcome to LinkLoop
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Pick a conversation from the sidebar to start messaging. Real-time
            sync will connect here later.
          </p>
          {/* TODO: WebSocket room subscribe when user selected — joinConversation(user.id) */}
        </div>
      </section>
    )
  }

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-ll-bg">
      <header className="flex shrink-0 items-center gap-3 border-b border-ll-border bg-ll-surface/90 px-3 py-3 backdrop-blur md:px-5">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition hover:bg-ll-surface-hover hover:text-white md:hidden"
            aria-label="Back to conversations"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : null}
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white shadow-md"
          style={{ backgroundColor: user.avatarColor }}
        >
          {user.name
            .split(' ')
            .map((p) => p[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold text-slate-100">
            {user.name}
          </h2>
          <p className="flex items-center gap-1.5 text-[13px] text-slate-400">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                user.online ? 'bg-ll-online' : 'bg-ll-offline'
              }`}
              aria-hidden
            />
            <span>
              {user.online ? 'Online' : 'Offline'}
              <span className="text-slate-600"> · </span>@{user.username}
            </span>
          </p>
        </div>
        {/* TODO: presence channel — subscribe to user presence updates */}
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 md:px-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          {isTyping ? (
            <div
              className="flex justify-start"
              role="status"
              aria-live="polite"
              aria-label={`${user.name} is typing`}
            >
              <div className="rounded-2xl rounded-bl-md bg-ll-bubble-in px-4 py-3 text-sm text-slate-300 shadow-sm">
                <span className="inline-flex items-center gap-1">
                  <span className="typing-dot h-2 w-2 rounded-full bg-slate-400" />
                  <span className="typing-dot typing-dot-delay-1 h-2 w-2 rounded-full bg-slate-400" />
                  <span className="typing-dot typing-dot-delay-2 h-2 w-2 rounded-full bg-slate-400" />
                </span>
              </div>
            </div>
          ) : null}
          <div ref={bottomRef} />
        </div>
      </div>

      <MessageInput onSend={onSend} disabled={!user} />
    </section>
  )
}
