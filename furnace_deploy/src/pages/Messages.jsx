import { useState } from 'react'
import { MEMBERS, MESSAGES } from '../data'
import { Send, Sparkles } from 'lucide-react'

const AI_DRAFTS = [
  "Brother, let us press into this together. Yah does not call us to comfort — He calls us to consecration. Stay in the Word this week.",
  "The Most High is faithful to complete the work He began in you. What specific area do you need to work on first?",
  "I hear you, brother. This is the furnace doing its work. Iron sharpens iron — let us sharpen each other. Bring this to Yah in prayer tonight.",
  "Scripture is clear on this. Let me share what the Word says, then let's build a plan together for this week.",
]

const AI_INSIGHTS = [
  { text: "Pattern detected: this mentee has referenced discipline struggles in 3 of the last 5 messages. Consider scheduling a focused accountability check-in.", scripture: "Proverbs 13:18 — poverty and shame to him that refuseth instruction" },
  { text: "Strong engagement this session. Suggested follow-up: assign a reflection prompt from Deuteronomy 8 on remembering Yah's provision.", scripture: "Deuteronomy 8:2 — remember all the way which Yah led thee" },
  { text: "Mentee tone shows breakthrough. This is a good moment to affirm and assign leadership-track reading.", scripture: "Isaiah 41:10 — fear thou not; for I am with thee" },
]

export default function Messages({ role }) {
  const [activeMember, setActiveMember] = useState(MEMBERS[0])
  const [messages, setMessages] = useState(MESSAGES)
  const [input, setInput] = useState('')
  const [aiThinking, setAiThinking] = useState(false)
  const [insight, setInsight] = useState(null)

  function sendMessage() {
    if (!input.trim()) return
    const newMsg = {
      id: Date.now(), from: role === 'mentor' ? 'Mentor' : activeMember.name,
      fromId: role === 'mentor' ? 99 : activeMember.id,
      to: role === 'mentor' ? activeMember.name : 'Mentor',
      text: input, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      type: role === 'mentor' ? 'mentor' : 'mentee'
    }
    setMessages(prev => [...prev, newMsg])
    setInput('')
    setAiThinking(true)
    setTimeout(() => {
      setAiThinking(false)
      setInsight(AI_INSIGHTS[Math.floor(Math.random() * AI_INSIGHTS.length)])
    }, 2000)
  }

  function aiDraft() {
    setInput(AI_DRAFTS[Math.floor(Math.random() * AI_DRAFTS.length)])
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Member List */}
      <div style={{ width: 220, flexShrink: 0, background: 'var(--eam)', borderRight: '1px solid var(--eal)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '14px 12px 8px', fontSize: 9, color: 'var(--eal)', letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: 600 }}>Conversations</div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px 8px' }}>
          {MEMBERS.map(m => (
            <button key={m.id}
              onClick={() => { setActiveMember(m); setInsight(null) }}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: activeMember.id === m.id ? 'var(--crd)' : 'transparent',
                marginBottom: 2, textAlign: 'left'
              }}
            >
              <div className="avatar avatar-sm">{m.initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: activeMember.id === m.id ? 'var(--gol)' : 'var(--cm)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.name}</div>
                <div style={{ fontSize: 10, color: 'var(--eal)' }}>{m.tier}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Header */}
        <div style={{ padding: '12px 16px', background: 'var(--cm)', borderBottom: '1px solid var(--cmd)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="avatar avatar-md">{activeMember.initials}</div>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 15, color: 'var(--crd)', fontWeight: 700 }}>{activeMember.name}</div>
            <div style={{ fontSize: 11, color: 'var(--tu)' }}>{activeMember.tier} · Year {activeMember.year}, Month {activeMember.month}</div>
          </div>
          <div style={{ marginLeft: 'auto', padding: '4px 10px', background: 'var(--cr)', color: 'var(--gol)', borderRadius: 20, fontSize: 10, fontWeight: 600 }}>
            ✦ AI-Assisted
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', gap: 8, alignItems: 'flex-end', flexDirection: msg.type === 'mentor' ? 'row-reverse' : 'row' }}>
              <div className={`avatar avatar-sm ${msg.type === 'ai' ? '' : ''}`}
                style={{ background: msg.type === 'ai' ? 'var(--go)' : msg.type === 'mentor' ? 'var(--cr)' : 'var(--eam)', color: msg.type === 'ai' ? 'var(--ea)' : 'var(--gol)' }}>
                {msg.type === 'ai' ? 'AI' : msg.type === 'mentor' ? 'CI' : activeMember.initials}
              </div>
              <div style={{ maxWidth: '70%', display: 'flex', flexDirection: 'column', gap: 2, alignItems: msg.type === 'mentor' ? 'flex-end' : 'flex-start' }}>
                {msg.type === 'ai' && <div style={{ fontSize: 10, color: 'var(--go)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Furnace AI — Mentor Insight</div>}
                <div style={{
                  padding: '9px 13px', borderRadius: 14, fontSize: 13, lineHeight: 1.5,
                  background: msg.type === 'ai' ? 'var(--ea)' : msg.type === 'mentor' ? 'var(--cr)' : 'var(--cm)',
                  color: msg.type === 'ai' ? 'var(--cmd)' : msg.type === 'mentor' ? 'var(--cm)' : 'var(--td)',
                  border: msg.type === 'ai' ? '1px solid var(--go)' : msg.type === 'mentor' ? 'none' : '1px solid var(--cmd)',
                  borderBottomLeftRadius: msg.type !== 'mentor' ? 4 : 14,
                  borderBottomRightRadius: msg.type === 'mentor' ? 4 : 14,
                }}>
                  {msg.text}
                  {msg.scripture && (
                    <div style={{ marginTop: 6, padding: '4px 8px', background: 'rgba(200,148,26,0.15)', borderLeft: '2px solid var(--go)', fontSize: 11, color: 'var(--gol)', fontStyle: 'italic' }}>
                      {msg.scripture}
                    </div>
                  )}
                  {msg.tags && (
                    <div style={{ marginTop: 6, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {msg.tags.map(t => <span key={t} className="chip chip-crimson" style={{ fontSize: 10 }}>{t}</span>)}
                    </div>
                  )}
                </div>
                <div style={{ fontSize: 10, color: 'var(--tu)', padding: '0 4px' }}>{msg.time}</div>
              </div>
            </div>
          ))}

          {aiThinking && (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div className="avatar avatar-sm" style={{ background: 'var(--go)', color: 'var(--ea)' }}>AI</div>
              <div style={{ padding: '8px 14px', background: 'var(--ea)', border: '1px solid var(--go)', borderRadius: 12, fontSize: 12, color: 'var(--gol)' }}>
                Furnace AI is analyzing...
              </div>
            </div>
          )}

          {insight && (
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <div className="avatar avatar-sm" style={{ background: 'var(--go)', color: 'var(--ea)' }}>AI</div>
              <div style={{ maxWidth: '70%' }}>
                <div style={{ fontSize: 10, color: 'var(--go)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>Furnace AI — Mentor Insight</div>
                <div style={{ padding: '9px 13px', background: 'var(--ea)', border: '1px solid var(--go)', borderRadius: '14px 14px 14px 4px', fontSize: 13, color: 'var(--cmd)', lineHeight: 1.5 }}>
                  {insight.text}
                  <div style={{ marginTop: 6, padding: '4px 8px', background: 'rgba(200,148,26,0.15)', borderLeft: '2px solid var(--go)', fontSize: 11, color: 'var(--gol)', fontStyle: 'italic' }}>
                    {insight.scripture}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div style={{ padding: '12px 16px', background: 'var(--cm)', borderTop: '1px solid var(--cmd)', display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <button className="btn btn-ghost btn-sm" onClick={aiDraft} style={{ flexShrink: 0, gap: 4 }}>
            <Sparkles size={12} /> AI Draft
          </button>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={`Write to ${activeMember.name}...`}
            style={{ flex: 1, height: 40, background: 'var(--pa)' }}
          />
          <button className="btn btn-primary btn-sm" onClick={sendMessage} style={{ flexShrink: 0 }}>
            <Send size={12} /> Send
          </button>
        </div>
      </div>
    </div>
  )
}
