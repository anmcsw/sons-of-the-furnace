import { useState } from 'react'
import { MEMBERS, MENTEE_TIERS, MENTOR_TIERS } from '../data'
import { Search, Filter, User } from 'lucide-react'

function MemberCard({ member, onClick }) {
  const tiers = member.track === 'mentor' ? MENTOR_TIERS : MENTEE_TIERS
  const tierData = tiers.find(t => t.name === member.tier)
  return (
    <div
      className="card"
      style={{ cursor: 'pointer', transition: 'border-color 0.15s', borderColor: 'var(--cmd)' }}
      onClick={() => onClick(member)}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--eal)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--cmd)'}
    >
      <div className="flex items-center gap-12 mb-12">
        <div className="avatar avatar-lg">{member.initials}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 15, color: 'var(--td)', fontWeight: 700 }}>{member.name}</div>
          <div style={{ fontSize: 11, color: 'var(--go)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 2 }}>{member.tier}</div>
          <div style={{ fontSize: 11, color: 'var(--tu)', marginTop: 1 }}>Year {member.year}, Month {member.month}</div>
        </div>
        <span className={`chip ${member.track === 'mentor' ? 'chip-gold' : 'chip-crimson'}`}>{member.track}</span>
      </div>

      <div className="progress-wrap mb-8">
        <div className="progress-fill" style={{ width: `${member.progress}%` }} />
      </div>
      <div className="flex items-center justify-between">
        <span style={{ fontSize: 11, color: 'var(--tu)' }}>Curriculum progress</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--cr)' }}>{member.progress}%</span>
      </div>

      <div className="divider" />

      <div className="flex gap-12" style={{ fontSize: 11, color: 'var(--tu)' }}>
        <span>🙏 {member.prayers} prayers</span>
        <span>📓 {member.journal} entries</span>
        <span style={{ marginLeft: 'auto' }}>Since {member.joined}</span>
      </div>
    </div>
  )
}

function MemberDetail({ member, onClose }) {
  const tiers = member.track === 'mentor' ? MENTOR_TIERS : MENTEE_TIERS
  const tierData = tiers.find(t => t.name === member.tier)
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(44,26,14,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 20
    }} onClick={onClose}>
      <div className="card" style={{ width: 500, maxHeight: '80vh', overflow: 'auto' }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="card-dark" style={{ margin: '-16px -16px 16px', padding: '20px', borderRadius: '14px 14px 0 0' }}>
          <div className="flex items-center gap-14">
            <div className="avatar" style={{ width: 56, height: 56, fontSize: 18 }}>{member.initials}</div>
            <div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: 'var(--gol)', fontWeight: 700 }}>{member.name}</div>
              <div style={{ color: 'var(--go)', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 }}>{member.tier}</div>
              <div style={{ color: 'var(--eal)', fontSize: 11, marginTop: 1 }}>Year {member.year} · Month {member.month} · {member.track}</div>
            </div>
          </div>
          {tierData && (
            <div className="scripture-block" style={{ marginTop: 12, background: 'rgba(200,148,26,0.1)', borderLeftColor: 'var(--go)' }}>
              Anchor: {tierData.verse}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="three-col mb-16">
          {[
            { label: 'Curriculum', value: `${member.progress}%` },
            { label: 'Prayers',    value: member.prayers },
            { label: 'Journal',    value: `${member.journal} entries` },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center', padding: '10px', background: 'var(--pa)', borderRadius: 8 }}>
              <div className="stat-num" style={{ fontSize: 22 }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="progress-wrap mb-8">
          <div className="progress-fill" style={{ width: `${member.progress}%` }} />
        </div>

        <div className="flex gap-8 mt-12">
          <button className="btn btn-primary" style={{ flex: 1 }}>Send Message</button>
          <button className="btn btn-ghost" style={{ flex: 1 }}>View Journal</button>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}

export default function Members() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = MEMBERS.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
                        m.tier.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || m.track === filter
    return matchSearch && matchFilter
  })

  return (
    <>
      {selected && <MemberDetail member={selected} onClose={() => setSelected(null)} />}
      <div className="page-header">
        <div>
          <div className="page-title">Members</div>
          <div className="page-subtitle">{MEMBERS.length} brothers in the program</div>
        </div>
        <div className="header-actions">
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--tu)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search members..." style={{ paddingLeft: 30, width: 200 }} />
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {['all','mentee','mentor'].map(f => (
              <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilter(f)}>
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="page-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {filtered.map(m => <MemberCard key={m.id} member={m} onClick={setSelected} />)}
          {filtered.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: 'var(--tu)' }}>
              No members found
            </div>
          )}
        </div>
      </div>
    </>
  )
}
