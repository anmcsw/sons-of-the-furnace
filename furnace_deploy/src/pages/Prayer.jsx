import { useState } from 'react'
import { PRAYER_REQUESTS, MEMBERS } from '../data'
import { Plus, CheckCircle } from 'lucide-react'

export default function Prayer() {
  const [prayers, setPrayers] = useState(PRAYER_REQUESTS)
  const [filter, setFilter] = useState('all')
  const [text, setText] = useState('')
  const [type, setType] = useState('personal')
  const [who, setWho] = useState('Marcus B.')

  function addPrayer() {
    if (!text.trim()) return
    const now = new Date()
    const date = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    setPrayers(prev => [{ id: Date.now(), memberId: 99, who, type, text, date, status: 'active' }, ...prev])
    setText('')
  }

  function markAnswered(id) {
    setPrayers(prev => prev.map(p => p.id === id ? { ...p, status: 'answered' } : p))
  }

  const filtered = prayers.filter(p => {
    if (filter === 'active') return p.status === 'active'
    if (filter === 'answered') return p.status === 'answered'
    if (filter === 'intercession') return p.type === 'intercession'
    return true
  })

  const answered = prayers.filter(p => p.status === 'answered').length

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Prayer Tracker</div>
          <div className="page-subtitle">{prayers.filter(p=>p.status==='active').length} active · {answered} answered</div>
        </div>
      </div>
      <div className="page-body">
        {/* Stats */}
        <div className="stat-grid mb-20">
          {[
            { label: 'Total Requests', value: prayers.length },
            { label: 'Active',         value: prayers.filter(p=>p.status==='active').length },
            { label: 'Answered',       value: answered },
            { label: 'Intercession',  value: prayers.filter(p=>p.type==='intercession').length },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-num">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add Request */}
        <div className="card mb-16">
          <div className="section-hdr">Add Prayer Request</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Be specific. Yah hears the details..."
              style={{ flex: 1, height: 80 }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
              <select value={type} onChange={e => setType(e.target.value)}>
                <option value="personal">Personal</option>
                <option value="intercession">Intercession</option>
              </select>
              <select value={who} onChange={e => setWho(e.target.value)}>
                {MEMBERS.map(m => <option key={m.id}>{m.name}</option>)}
                <option>Mentor (self)</option>
              </select>
              <button className="btn btn-primary" onClick={addPrayer}>
                <Plus size={13} /> Add
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
          {['all', 'active', 'intercession', 'answered'].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Prayer List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(p => (
            <div key={p.id} className="card" style={{
              borderLeft: `3px solid ${p.status === 'answered' ? '#2D7A3A' : p.type === 'intercession' ? 'var(--go)' : 'var(--cr)'}`,
              borderRadius: '0 12px 12px 0'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <div className="avatar avatar-sm" style={{ marginTop: 2 }}>
                  {MEMBERS.find(m => m.id === p.memberId)?.initials || 'CI'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--tu)', textTransform: 'uppercase', letterSpacing: 0.8 }}>{p.who}</span>
                    <span className={`chip ${p.status === 'answered' ? 'chip-green' : p.type === 'intercession' ? 'chip-gold' : 'chip-crimson'}`}>
                      {p.status === 'answered' ? 'Answered' : p.type}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--tu)', marginLeft: 'auto' }}>{p.date}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--td)', lineHeight: 1.5 }}>{p.text}</div>
                </div>
                {p.status !== 'answered' && (
                  <button className="btn btn-ghost btn-sm" onClick={() => markAnswered(p.id)}
                    style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <CheckCircle size={12} /> Mark Answered
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
