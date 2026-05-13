/**
 * Dummy seed data for LinkLoop UI development.
 * TODO: Replace with REST/GraphQL fetches — e.g. GET /api/conversations, GET /api/users
 */

export const CURRENT_USER_ID = 'me'

/** @typedef {{ id: string; senderId: string; text: string; sentAt: string }} ChatMessage */

/** @typedef {{ id: string; name: string; username: string; avatarColor: string; online: boolean; unreadCount: number; lastPreview: string; lastAt: string; messages: ChatMessage[] }} ConversationUser */

/** @type {ConversationUser[]} */
export const initialConversations = [
  {
    id: 'u1',
    name: 'Sarah Chen',
    username: 'sarahc',
    avatarColor: '#ec4899',
    online: true,
    unreadCount: 3,
    lastPreview: 'Can we sync before the demo?',
    lastAt: '2026-05-13T14:22:00Z',
    messages: [
      {
        id: 'm1',
        senderId: 'u1',
        text: 'Hey! Did you get a chance to review the wireframes?',
        sentAt: '2026-05-13T13:10:00Z',
      },
      {
        id: 'm2',
        senderId: 'me',
        text: 'Yes — left a few comments in Figma. Overall looks solid.',
        sentAt: '2026-05-13T13:12:00Z',
      },
      {
        id: 'm3',
        senderId: 'u1',
        text: 'Perfect, thanks. Can we sync before the demo?',
        sentAt: '2026-05-13T14:22:00Z',
      },
    ],
  },
  {
    id: 'u2',
    name: 'Alex Rivera',
    username: 'arivera',
    avatarColor: '#22c55e',
    online: true,
    unreadCount: 0,
    lastPreview: 'Sounds good — ping me anytime.',
    lastAt: '2026-05-13T12:05:00Z',
    messages: [
      {
        id: 'm4',
        senderId: 'u2',
        text: 'Pushed a fix for the scroll bug in the sidebar.',
        sentAt: '2026-05-13T11:50:00Z',
      },
      {
        id: 'm5',
        senderId: 'me',
        text: 'Nice catch. I will pull and verify on mobile.',
        sentAt: '2026-05-13T11:58:00Z',
      },
      {
        id: 'm6',
        senderId: 'u2',
        text: 'Sounds good — ping me anytime.',
        sentAt: '2026-05-13T12:05:00Z',
      },
    ],
  },
  {
    id: 'u3',
    name: 'Jordan Lee',
    username: 'jlee',
    avatarColor: '#f59e0b',
    online: false,
    unreadCount: 12,
    lastPreview: 'Uploading the deck now.',
    lastAt: '2026-05-12T18:40:00Z',
    messages: [
      {
        id: 'm7',
        senderId: 'me',
        text: 'Do you have the Q2 deck handy?',
        sentAt: '2026-05-12T18:35:00Z',
      },
      {
        id: 'm8',
        senderId: 'u3',
        text: 'Uploading the deck now.',
        sentAt: '2026-05-12T18:40:00Z',
      },
    ],
  },
  {
    id: 'u4',
    name: 'Dev Team',
    username: 'dev-team',
    avatarColor: '#6366f1',
    online: true,
    unreadCount: 1,
    lastPreview: 'CI is green on main.',
    lastAt: '2026-05-13T09:00:00Z',
    messages: [
      {
        id: 'm9',
        senderId: 'u4',
        text: 'CI is green on main.',
        sentAt: '2026-05-13T09:00:00Z',
      },
    ],
  },
]

export const currentUserProfile = {
  id: CURRENT_USER_ID,
  name: 'You',
  email: 'you@example.com',
  username: 'you',
  avatarColor: '#5865f2',
}
