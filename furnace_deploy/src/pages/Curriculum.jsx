import { useState } from 'react'
import { MENTEE_TIERS, MENTOR_TIERS, MENTEE_MONTHS } from '../data'
import { ChevronDown, ChevronRight, CheckCircle, Circle, Clock } from 'lucide-react'

const MONTHS_PLACEHOLDER = Array.from({ length: 12 }, (_, i) => ({
  m: i + 1,
  title: `Month ${i + 1} — Coming in full curriculum`,
  scripture: 'Proverbs 25:2',
  milestones: ['Study completed', 'Elder review received']
}))

export default function Curriculum({ role }) {
  const [track, setTrack] = useState('mentee')
  const [activeYear, setActiveYear] = useState(1)
  const [expandedMonth, setExpandedMonth] = useState(null)

  const tiers = track === 'mentee' ? MENTEE_TIERS : MENTOR_TIERS
  const activeTier = tiers.find(t => t.year === activeYear)
  const months = MENTEE_MONTHS[activeYear] || MONTHS_PLACEHOLDER

  // Simulate progress (Year 1 done, Year 2 in progress month 8)
  function getStatus(year, month) {
    if (year < 2) return 'done'
    if (year === 2 && month < 8) return 'done'
    if (year === 2 && month === 8) return 'current'
    return 'locked'
  }

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Curriculum</div>
          <div className="page-subtitle">84 Monthly Milestones — Show Thyself Approved</div>
        </div>
        <div className="header-actions">
          <div style={{ display: 'flex', gap: 4, background: 'var(--eam)', padding: 3, borderRadius: 8 }}>
            {['mentee', 'mentor'].map(t => (
              <button key={t} className={`btn btn-sm ${track === t ? 'btn-primary' : ''}`}
                style={{ background: track === t ? 'var(--cr)' : 'transparent', color: track === t ? 'var(--gol)' : 'var(--tu)', border: 'none' }}
                onClick={() => { setTrack(t); setActiveYear(1) }}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Year Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 20 }}>
          {tiers.map(t => (
            <button key={t.year} onClick={() => setActiveYear(t.year)}
              style={{
                padding: '10px 6px', borderRadius: 10, border: `1px solid ${activeYear === t.year ? 'var(--go)' : 'var(--cmd)'}`,
                background: activeYear === t.year ? 'var(--ea)' : 'var(--cm)',
                cursor: 'pointer', textAlign: 'center', transition: 'all 0.15s'
              }}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, fontWeight: 700, color: activeYear === t.year ? 'var(--gol)' : 'var(--cr)' }}>{t.year}</div>
              <div style={{ fontSize: 10, color: activeYear === t.year ? 'var(--go)' : 'var(--tu)', marginTop: 2, lineHeight: 1.3 }}>{t.name}</div>
            </button>
          ))}
        </div>

        {/* Year Banner */}
        {activeTier && (
          <div className="card-dark mb-16" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: 'var(--go)', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 600 }}>Year {activeYear} of 7</div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, color: 'var(--gol)', fontWeight: 700, marginTop: 4 }}>{activeTier.name}</div>
                <div style={{ color: 'var(--cmd)', fontSize: 13, marginTop: 4 }}>{activeTier.theme}</div>
                <div style={{ marginTop: 10, padding: '8px 12px', background: 'rgba(200,148,26,0.1)', borderLeft: '2px solid var(--go)', borderRadius: '0 6px 6px 0', fontSize: 12, color: 'var(--gol)', fontStyle: 'italic' }}>
                  Anchor Scripture: {activeTier.verse}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, color: 'var(--gol)', fontWeight: 700, lineHeight: 1 }}>12</div>
                <div style={{ fontSize: 10, color: 'var(--eal)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 }}>months</div>
              </div>
            </div>
          </div>
        )}

        {/* Month List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {months.map(month => {
            const status = getStatus(activeYear, month.m)
            const isOpen = expandedMonth === month.m
            return (
              <div key={month.m}
                style={{
                  background: 'var(--cm)', borderRadius: 10,
                  border: `1px solid ${status === 'current' ? 'var(--go)' : 'var(--cmd)'}`,
                  borderLeft: `3px solid ${status === 'done' ? '#2D7A3A' : status === 'current' ? 'var(--go)' : 'var(--cmd)'}`,
                  borderRadius: '0 10px 10px 0',
                  opacity: status === 'locked' ? 0.65 : 1,
                }}
              >
                <button
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                  onClick={() => setExpandedMonth(isOpen ? null : month.m)}
                >
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700,
                    background: status === 'done' ? '#27500A' : status === 'current' ? 'var(--go)' : 'var(--eam)',
                    color: status === 'done' ? '#C0DD97' : status === 'current' ? 'var(--ea)' : 'var(--eal)',
                  }}>{month.m}</div>
                  <div style={{ flex: 1, fontWeight: 600, fontSize: 13, color: 'var(--td)' }}>
                    Month {month.m} — {month.title}
                  </div>
                  <span style={{
                    padding: '2px 8px', borderRadius: 20, fontSize: 10, fontWeight: 600, flexShrink: 0,
                    background: status === 'done' ? 'var(--green-light)' : status === 'current' ? '#FAEEDA' : '#F1EFE8',
                    color: status === 'done' ? 'var(--green)' : status === 'current' ? '#633806' : '#5F5E5A',
                  }}>
                    {status === 'done' ? 'Complete' : status === 'current' ? 'Active' : 'Upcoming'}
                  </span>
                  {isOpen ? <ChevronDown size={14} color="var(--tu)" /> : <ChevronRight size={14} color="var(--tu)" />}
                </button>

                {isOpen && (
                  <div style={{ padding: '0 14px 14px 50px', borderTop: '1px solid var(--cmd)' }}>
                    <div style={{ fontSize: 12, color: 'var(--tu)', marginTop: 10, lineHeight: 1.6 }}>
                      Key Scripture: <span style={{ fontStyle: 'italic', color: 'var(--crd)' }}>{month.scripture}</span>
                    </div>
                    <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {month.milestones.map((ms, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                          {status === 'done'
                            ? <CheckCircle size={12} color="var(--green)" />
                            : status === 'current'
                            ? <Clock size={12} color="var(--go)" />
                            : <Circle size={12} color="var(--eal)" />}
                          <span style={{ color: status === 'done' ? 'var(--green)' : 'var(--tu)' }}>{ms}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
