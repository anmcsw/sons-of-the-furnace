import { MEMBERS, MENTEE_TIERS } from '../data'

function BarRow({ label, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ fontSize: 11, color: 'var(--tu)', width: 80, flexShrink: 0 }}>{label}</div>
      <div style={{ flex: 1, height: 6, background: 'var(--cmd)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${value}%`, background: color, borderRadius: 4, transition: 'width 0.6s' }} />
      </div>
      <div style={{ fontSize: 11, color: 'var(--tu)', width: 32, textAlign: 'right' }}>{value}%</div>
    </div>
  )
}

export default function Progress() {
  const mentees = MEMBERS.filter(m => m.track === 'mentee')
  const mentors = MEMBERS.filter(m => m.track === 'mentor')
  const avg = Math.round(MEMBERS.reduce((s, m) => s + m.progress, 0) / MEMBERS.length)

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Progress</div>
          <div className="page-subtitle">Cohort overview — {MEMBERS.length} members</div>
        </div>
      </div>
      <div className="page-body">
        {/* Top Stats */}
        <div className="stat-grid mb-20">
          {[
            { label: 'Avg Completion',  value: `${avg}%`         },
            { label: 'Mentees Active',  value: mentees.length    },
            { label: 'Mentors Active',  value: mentors.length    },
            { label: 'Years Covered',   value: '7'               },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-num">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tier Distribution */}
        <div className="card mb-16">
          <div className="section-hdr">Tier Distribution — Mentee Track</div>
          {MENTEE_TIERS.map(t => {
            const count = MEMBERS.filter(m => m.tier === t.name).length
            const pct = Math.round((count / MEMBERS.length) * 100)
            return (
              <div key={t.year} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--td)' }}>Year {t.year} — {t.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--tu)' }}>{count} member{count !== 1 ? 's' : ''}</span>
                </div>
                <div style={{ height: 6, background: 'var(--cmd)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: 'var(--cr)', borderRadius: 4 }} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Individual Progress */}
        <div className="section-hdr">Individual Progress</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {MEMBERS.map(m => (
            <div key={m.id} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div className="avatar avatar-md">{m.initials}</div>
                <div>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 14, color: 'var(--td)', fontWeight: 700 }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--tu)' }}>{m.tier} · Year {m.year}, Month {m.month}</div>
                </div>
                <span className={`chip ml-auto ${m.track === 'mentor' ? 'chip-gold' : 'chip-crimson'}`}>{m.track}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <BarRow label="Curriculum" value={m.progress}  color="var(--cr)" />
                <BarRow label="Prayer log" value={m.prayers * 8}  color="#2D7A3A" />
                <BarRow label="Journal"    value={Math.min(m.journal * 2, 100)} color="var(--go)" />
              </div>
              {m.progress === 100 && (
                <div style={{ marginTop: 10, fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>
                  ✦ Tier complete — evaluating for next year
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
