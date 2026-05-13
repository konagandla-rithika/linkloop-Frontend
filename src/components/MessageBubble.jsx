import { CURRENT_USER_ID } from '../data/dummyData'

function formatTime(iso) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

export default function MessageBubble({ message }) {
  const isOwn = message.senderId === CURRENT_USER_ID

  return (
    <div
      className={`flex w-full ${isOwn ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[min(85%,28rem)] rounded-2xl px-3.5 py-2 shadow-sm transition-transform hover:scale-[1.01] ${
          isOwn
            ? 'rounded-br-md bg-ll-bubble-out text-white'
            : 'rounded-bl-md bg-ll-bubble-in text-slate-100'
        }`}
      >
        <p className="text-[15px] leading-snug">{message.text}</p>
        <p
          className={`mt-1 text-right text-[11px] tabular-nums ${
            isOwn ? 'text-indigo-100/80' : 'text-slate-400'
          }`}
        >
          {formatTime(message.sentAt)}
        </p>
      </div>
    </div>
  )
}
