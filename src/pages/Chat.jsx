import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatWindow from '../components/ChatWindow'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import {
  CURRENT_USER_ID,
  currentUserProfile,
  initialConversations,
} from '../data/dummyData'

function cloneConversations() {
  return initialConversations.map((c) => ({
    ...c,
    messages: c.messages.map((m) => ({ ...m })),
  }))
}

export default function Chat() {
  const navigate = useNavigate()
  const [conversations, setConversations] = useState(cloneConversations)
  const [selectedId, setSelectedId] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 768px)').matches
      ? initialConversations[0]?.id ?? null
      : null,
  )
  const [mobileView, setMobileView] = useState('list')
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (selectedId !== 'u2') {
      const reset = window.setTimeout(() => setIsTyping(false), 0)
      return () => window.clearTimeout(reset)
    }
    const show = window.setTimeout(() => setIsTyping(true), 900)
    const hide = window.setTimeout(() => setIsTyping(false), 3500)
    return () => {
      window.clearTimeout(show)
      window.clearTimeout(hide)
    }
  }, [selectedId])

  const selected = useMemo(
    () => conversations.find((c) => c.id === selectedId) ?? null,
    [conversations, selectedId],
  )

  const sidebarUsers = useMemo(
    () =>
      conversations.map((c) => ({
        id: c.id,
        name: c.name,
        username: c.username,
        avatarColor: c.avatarColor,
        online: c.online,
        unreadCount: c.unreadCount,
        lastPreview: c.lastPreview,
        lastAt: c.lastAt,
      })),
    [conversations],
  )

  const handleSelect = useCallback((id) => {
    setSelectedId(id)
    setMobileView('chat')
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
    )
    // TODO: POST /api/conversations/:id/read — mark last read message id
  }, [])

  function handleSend(text) {
    if (!selectedId) return
    const now = new Date().toISOString()
    const newId = `local-${Date.now()}`
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== selectedId) return c
        const nextMessages = [
          ...c.messages,
          {
            id: newId,
            senderId: CURRENT_USER_ID,
            text,
            sentAt: now,
          },
        ]
        return {
          ...c,
          messages: nextMessages,
          lastPreview: text,
          lastAt: now,
        }
      }),
    )
    // TODO: optimistic POST /api/messages then reconcile id from server; or emit over WebSocket
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-ll-bg">
      <Navbar
        variant="app"
        user={currentUserProfile}
        onSignOut={() => navigate('/login')}
      />
      <div className="flex min-h-0 flex-1">
        <div
          className={
            mobileView === 'chat'
              ? 'hidden h-full min-h-0 md:flex md:shrink-0'
              : 'flex h-full min-h-0 w-full shrink-0 md:w-auto'
          }
        >
          <Sidebar
            users={sidebarUsers}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        </div>
        <div
          className={
            mobileView === 'list'
              ? 'hidden min-h-0 min-w-0 flex-1 md:flex'
              : 'flex min-h-0 min-w-0 flex-1 flex-col'
          }
        >
          <ChatWindow
            user={
              selected
                ? {
                    id: selected.id,
                    name: selected.name,
                    username: selected.username,
                    avatarColor: selected.avatarColor,
                    online: selected.online,
                  }
                : null
            }
            messages={selected?.messages ?? []}
            isTyping={isTyping}
            onSend={handleSend}
            onBack={() => setMobileView('list')}
          />
        </div>
      </div>
      {/* TODO: global socket — new Message events update conversations / unread; presence updates online flags */}
    </div>
  )
}
