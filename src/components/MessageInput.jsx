import { useState } from 'react'

/**
 * @param {{ onSend: (text: string) => void; disabled?: boolean }} props
 */
export default function MessageInput({ onSend, disabled }) {
  const [value, setValue] = useState('')

  function submit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    // TODO: Wire to WebSocket emit — e.g. socket.emit('message', { conversationId, text })
  }

  return (
    <form
      onSubmit={submit}
      className="border-t border-ll-border bg-ll-surface/80 p-3 backdrop-blur-md md:p-4"
    >
      <div className="mx-auto flex max-w-5xl items-end gap-2 rounded-2xl border border-ll-border bg-ll-bg/90 px-2 py-2 shadow-inner transition-colors focus-within:border-ll-accent/50 focus-within:ring-1 focus-within:ring-ll-accent/30 md:gap-3">
        <label htmlFor="linkloop-message" className="sr-only">
          Message
        </label>
        <textarea
          id="linkloop-message"
          rows={1}
          value={value}
          disabled={disabled}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              submit(e)
            }
          }}
          placeholder={
            disabled ? 'Select a conversation…' : 'Message… (Enter to send)'
          }
          className="max-h-40 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2.5 text-[15px] text-slate-100 placeholder:text-slate-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="group inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-ll-accent px-4 text-sm font-semibold text-white shadow-md transition hover:bg-ll-accent-hover hover:shadow-lg disabled:pointer-events-none disabled:opacity-40"
        >
          <span className="transition group-hover:translate-x-0.5">Send</span>
        </button>
      </div>
      <p className="mx-auto mt-2 max-w-5xl text-center text-[11px] text-slate-500">
        {/* TODO: Typing events — socket.emit('typing', { conversationId, isTyping }) debounced from textarea */}
        Shift+Enter for a new line
      </p>
    </form>
  )
}
