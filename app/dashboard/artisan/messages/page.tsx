'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Phone } from 'lucide-react'

const conversations = [
  {
    id: 1, client: 'Jean MOSALA', mission: 'Electricité — Gombe', nonLus: 1, heure: '09:14',
    messages: [
      { id: 1, de: 'client', texte: 'Bonjour, êtes-vous disponible demain matin ?', heure: '08:30' },
      { id: 2, de: 'artisan', texte: 'Oui, je suis disponible. Quelle heure vous convient ?', heure: '08:40' },
      { id: 3, de: 'client', texte: 'Parfait, à 9h si possible.', heure: '09:00' },
      { id: 4, de: 'artisan', texte: 'Très bien, je serai là à 9h.', heure: '09:14' },
    ],
  },
  {
    id: 2, client: 'Marie LUNDA', mission: 'Electricité — Kalamu', nonLus: 0, heure: 'Hier',
    messages: [
      { id: 1, de: 'client', texte: 'Bonsoir, j\'ai un problème électrique urgent.', heure: 'Hier 18:00' },
      { id: 2, de: 'artisan', texte: 'Bonsoir, je passe demain matin.', heure: 'Hier 18:30' },
    ],
  },
]

export default function ArtisanMessagesPage() {
  const [activeConv, setActiveConv] = useState(conversations[0])
  const [newMsg, setNewMsg] = useState('')
  const [localMessages, setLocalMessages] = useState(conversations[0].messages)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [localMessages])

  const handleSend = () => {
    if (!newMsg.trim()) return
    setLocalMessages((prev) => [...prev, { id: prev.length + 1, de: 'artisan', texte: newMsg.trim(), heure: 'Maintenant' }])
    setNewMsg('')
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>Messages</h1>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex" style={{ height: '600px' }}>
        <div className="w-64 border-r border-gray-100 flex-col hidden sm:flex">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Clients</p>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {conversations.map((conv) => (
              <button key={conv.id} type="button"
                onClick={() => { setActiveConv(conv); setLocalMessages(conv.messages) }}
                className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${activeConv.id === conv.id ? 'bg-blue-50/50' : ''}`}
              >
                <div className="w-9 h-9 rounded-full bg-[#f97316]/15 flex items-center justify-center font-bold text-[#f97316] text-sm shrink-0">
                  {conv.client.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <p className="font-semibold text-sm text-gray-900 truncate">{conv.client}</p>
                    <span className="text-xs text-gray-400 ml-1 shrink-0">{conv.heure}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{conv.mission}</p>
                </div>
                {conv.nonLus > 0 && (
                  <span className="w-4 h-4 bg-[#f97316] text-white text-[9px] rounded-full flex items-center justify-center font-bold shrink-0">
                    {conv.nonLus}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 flex flex-col min-w-0">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#f97316]/15 flex items-center justify-center font-bold text-[#f97316] text-sm">
              {activeConv.client.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900">{activeConv.client}</p>
              <p className="text-xs text-gray-500">{activeConv.mission}</p>
            </div>
            <a href="tel:+243812345678" className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-[#1f3d87] text-white text-xs font-semibold rounded-lg hover:bg-[#152c63] transition-colors">
              <Phone size={13} />
              Appeler
            </a>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {localMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.de === 'artisan' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${msg.de === 'artisan' ? 'bg-[#1f3d87] text-white rounded-tr-sm' : 'bg-gray-100 text-gray-900 rounded-tl-sm'}`}>
                  <p>{msg.texte}</p>
                  <p className={`text-[10px] mt-1 ${msg.de === 'artisan' ? 'text-white/60 text-right' : 'text-gray-400'}`}>{msg.heure}</p>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="border-t border-gray-100 px-4 py-3 flex gap-2">
            <input
              type="text"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
              placeholder="Répondre au client..."
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
            />
            <button type="button" onClick={handleSend} disabled={!newMsg.trim()}
              className="p-2.5 bg-[#1f3d87] text-white rounded-xl hover:bg-[#152c63] transition-colors disabled:opacity-40"
              aria-label="Envoyer"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
