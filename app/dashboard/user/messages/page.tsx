'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Phone, Star } from 'lucide-react'

const conversations = [
  {
    id: 1, artisan: 'Patient MWAMBA', metier: 'Electricien', note: 4.9,
    mission: 'Electricité — Gombe', nonLus: 2, dernierMsg: 'Je serai là à 9h tapante.',
    heure: '09:14',
    messages: [
      { id: 1, de: 'artisan', texte: 'Bonjour, j\'ai bien reçu votre demande pour l\'installation électrique.', heure: '08:30' },
      { id: 2, de: 'user', texte: 'Bonjour ! Oui, c\'est pour 2 prises et un disjoncteur.', heure: '08:45' },
      { id: 3, de: 'artisan', texte: 'D\'accord. Je passe demain matin. Vous êtes disponible à partir de 9h ?', heure: '08:50' },
      { id: 4, de: 'user', texte: 'Oui, 9h c\'est parfait.', heure: '09:00' },
      { id: 5, de: 'artisan', texte: 'Je serai là à 9h tapante.', heure: '09:14' },
    ],
  },
  {
    id: 2, artisan: 'Gervais BOLA', metier: 'Plombier', note: 4.7,
    mission: 'Plomberie — Lingwala', nonLus: 0, dernierMsg: 'Travaux terminés. Merci !',
    heure: 'Hier',
    messages: [
      { id: 1, de: 'artisan', texte: 'Bonjour. Les travaux sont terminés. Tout fonctionne correctement.', heure: 'Hier 14:00' },
      { id: 2, de: 'user', texte: 'Parfait, merci pour le travail bien fait !', heure: 'Hier 14:30' },
      { id: 3, de: 'artisan', texte: 'Travaux terminés. Merci !', heure: 'Hier 14:31' },
    ],
  },
]

export default function MessagesPage() {
  const [activeConv, setActiveConv] = useState(conversations[0])
  const [newMsg, setNewMsg] = useState('')
  const [localMessages, setLocalMessages] = useState(conversations[0].messages)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [localMessages])

  const handleSelectConv = (conv: typeof conversations[0]) => {
    setActiveConv(conv)
    setLocalMessages(conv.messages)
  }

  const handleSend = () => {
    if (!newMsg.trim()) return
    const msg = { id: localMessages.length + 1, de: 'user', texte: newMsg.trim(), heure: 'Maintenant' }
    setLocalMessages((prev) => [...prev, msg])
    setNewMsg('')
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
        Messages
      </h1>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex" style={{ height: '600px' }}>
        {/* Conversation list */}
        <div className="w-64 border-r border-gray-100 flex flex-col shrink-0 hidden sm:flex">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Conversations</p>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                type="button"
                onClick={() => handleSelectConv(conv)}
                className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${
                  activeConv.id === conv.id ? 'bg-blue-50/50' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-sm shrink-0">
                  {conv.artisan.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm text-gray-900 truncate">{conv.artisan}</p>
                    <span className="text-xs text-gray-400 shrink-0 ml-1">{conv.heure}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{conv.dernierMsg}</p>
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

        {/* Chat panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Chat header */}
          <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-sm shrink-0">
              {activeConv.artisan.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900">{activeConv.artisan}</p>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{activeConv.metier}</span>
                <span className="flex items-center gap-0.5">
                  <Star size={10} className="text-[#f59e0b] fill-[#f59e0b]" />
                  {activeConv.note}
                </span>
                <span>·</span>
                <span>{activeConv.mission}</span>
              </div>
            </div>
            <a
              href="tel:+243812000001"
              className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-[#1f3d87] text-white text-xs font-semibold rounded-lg hover:bg-[#152c63] transition-colors"
            >
              <Phone size={13} />
              Appeler
            </a>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {localMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.de === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
                    msg.de === 'user'
                      ? 'bg-[#1f3d87] text-white rounded-tr-sm'
                      : 'bg-gray-100 text-gray-900 rounded-tl-sm'
                  }`}
                >
                  <p>{msg.texte}</p>
                  <p className={`text-[10px] mt-1 ${msg.de === 'user' ? 'text-white/60 text-right' : 'text-gray-400'}`}>
                    {msg.heure}
                  </p>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 px-4 py-3 flex gap-2">
            <input
              type="text"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
              placeholder="Écrivez un message..."
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!newMsg.trim()}
              className="p-2.5 bg-[#1f3d87] text-white rounded-xl hover:bg-[#152c63] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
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
