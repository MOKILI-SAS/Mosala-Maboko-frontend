'use client'

import { useEffect, useState } from 'react'
import { Send, MessageSquare } from 'lucide-react'
import {
  fetchChatConversations,
  fetchChatMessages,
  sendChatMessage,
  type ChatConversationDto,
  type ChatMessageDto,
} from '@/lib/api'

export default function ChatPanel({ role }: { role: 'user' | 'artisan' }) {
  const [conversations, setConversations] = useState<ChatConversationDto[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [messages, setMessages] = useState<ChatMessageDto[]>([])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchChatConversations(role)
      .then((res) => {
        const list = Array.isArray(res.conversations) ? res.conversations : []
        setConversations(list)
        if (list.length > 0) setSelectedId(list[0].service_request_id)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Impossible de charger les conversations.'))
      .finally(() => setLoading(false))
  }, [role])

  useEffect(() => {
    if (!selectedId) return
    fetchChatMessages(role, selectedId)
      .then((res) => setMessages(Array.isArray(res.messages) ? res.messages : []))
      .catch(() => {})
  }, [role, selectedId])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedId || !draft.trim() || sending) return
    setSending(true)
    try {
      const msg = await sendChatMessage(role, { service_request_id: selectedId, message: draft.trim() })
      setMessages((prev) => [...prev, msg])
      setDraft('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Envoi impossible.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Messages {role === 'artisan' ? 'Technicien ↔ Client' : 'Client ↔ Technicien'}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {role === 'artisan'
            ? 'Échangez directement avec vos clients assignés'
            : 'Échangez en direct avec le technicien affecté à votre mission'}
        </p>
      </div>

      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Chargement des échanges...</div>
      ) : conversations.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center space-y-2">
          <MessageSquare size={28} className="mx-auto text-[#1f3d87]" />
          <p className="text-sm font-semibold text-gray-700">Aucune discussion active pour le moment.</p>
          <p className="text-xs text-gray-500">Les conversations apparaissent dès qu&apos;une mission vous est attribuée.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm min-h-[460px]">
          <div className="border-r border-gray-100 divide-y divide-gray-100">
            {conversations.map((c) => (
              <button
                key={c.service_request_id}
                type="button"
                onClick={() => setSelectedId(c.service_request_id)}
                className={`w-full text-left p-4 transition-colors ${selectedId === c.service_request_id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
              >
                <div className="text-xs font-mono font-bold text-[#1f3d87]">{c.request_code}</div>
                <div className="font-bold text-sm text-gray-900 mt-0.5">{role === 'artisan' ? c.user_name : c.artisan_name}</div>
                <div className="text-xs text-gray-500 truncate">{c.category_name} · {c.commune}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 flex flex-col">
            <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[380px]">
              {messages.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-8">Aucun message pour cette mission.</p>
              ) : (
                messages.map((m) => {
                  const mine = m.sender_role === role
                  return (
                    <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${mine ? 'bg-[#1f3d87] text-white' : 'bg-gray-100 text-gray-900'}`}>
                        <p>{m.message}</p>
                        <p className="text-[10px] opacity-65 mt-1">{m.created_at}</p>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
            <form onSubmit={handleSend} className="p-4 border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Écrivez votre message..."
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-sm font-bold hover:bg-[#ea6600] disabled:opacity-50"
              >
                <Send size={15} />
                Envoyer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
