import { MEMBERS, PRAYER_REQUESTS, MENTEE_TIERS } from '../data'
import { TrendingUp, Heart, BookOpen, Users, Flame } from 'lucide-react'

export default function Dashboard({ role }) {
  const active = MEMBERS.filter(m => m.status === 'active')
  const prayers = PRAYER_REQUESTS.filter(p => p.status === 'active')
  const avg = Math.round(active.reduce((s, m) => s + m.progress, 0) / active.length)

  return (
    <div className="page-body">
      {/* Welcome Banner */}
      <div className="card-dark mb-20" style={{ padding: '20px 24px', borderLeft: '3px solid var(--go)', borderRadius: '0 14px 14px 0' }}>
        <div style={{ fontSize: 11, color: 'var(--go)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>
          Zechariah 13:9
        </div>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: 'var(--gol)', fontWeight: 700 }}>
          The Furnace Is Working
        </div>
        <div style={{ color: 'var(--cmd)', fontSize: 13, marginTop: 6, lineHeight: 1.6, maxWidth: 600 }}>
          "I will bring the third part through the fire, and will refine them as silver is refined, and will try them as gold is tried."
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="chip chip-gold">7-Year Journey</span>
          <span className="chip chip-crimson">{active.length} Active Members</span>
          <span className="chip chip-green">{PRAYER_REQUESTS.filter(p=>p.status==='answered').length} Answered Prayers</span>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid mb-20">
        {[
          { icon: Users,      label: 'Active Members',   value: active.length,  sub: 'in program' },
          { icon: TrendingUp, label: 'Avg Completion',   value: `${avg}%`,     sub: 'curriculum' },
          { icon: Heart,      label: 'Active Prayers',   value: prayers.length, sub: 'believing' },
          { icon: BookOpen,   label: 'Journal Entries',  value: 38,             sub: 'this month' },
        ].map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="stat-card">
            <div className="flex items-center gap-8 mb-8">
              <Icon size={16} color="var(--cr)" />
              <span className="text-muted">{label}</span>
            </div>
            <div className="stat-num">{value}</div>
            <div className="stat-label">{sub}</div>
          </div>
        ))}
      </div>

      <div className="two-col">
        {/* Members */}
        <div className="card">
          <div className="section-hdr">Cohort Status</div>
          <div className="flex-col gap-10">
            {MEMBERS.slice(0, 5).map(m => (
              <div key={m.id} className="flex items-center gap-10">
                <div className="avatar avatar-sm">{m.initials}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex items-center gap-6">
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--td)' }}>{m.name}</span>
                    <span className="chip chip-crimson" style={{ fontSize: 10 }}>{m.tier}</span>
                  </div>
                  <div className="progress-wrap mt-4">
                    <div className="progress-fill" style={{ width: `${m.progress}%` }} />
                  </div>
                </div>
                <span style={{ fontSize: 12, color: 'var(--tu)', flexShrink: 0 }}>{m.progress}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Journey Map */}
        <div className="card">
          <div className="section-hdr">7-Year Tier Map</div>
          <div className="flex-col gap-6">
            {MENTEE_TIERS.map((t, i) => (
              <div key={t.year} className="flex items-center gap-10" style={{
                padding: '8px 10px',
                background: i < 2 ? 'rgba(139,26,26,0.06)' : 'transparent',
                borderRadius: 8,
                borderLeft: i < 2 ? '2px solid var(--cr)' : '2px solid var(--cmd)',
                borderRadius: i < 2 ? '0 8px 8px 0' : '0 8px 8px 0'
              }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: i < 2 ? 'var(--cr)' : 'var(--cmd)',
                  color: i < 2 ? 'var(--gol)' : 'var(--tu)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 700, flexShrink: 0
                }}>{t.year}</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: i < 2 ? 'var(--cr)' : 'var(--tm)' }}>{t.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--tu)' }}>{t.theme.split('—')[0].trim()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Prayers */}
      <div className="card mt-16">
        <div className="section-hdr">Recent Prayer Requests</div>
        <div className="flex-col gap-8">
          {PRAYER_REQUESTS.filter(p => p.status === 'active').slice(0, 3).map(p => (
            <div key={p.id} className="flex items-start gap-10" style={{
              padding: '10px 12px',
              background: 'var(--pa)',
              borderRadius: 8,
              borderLeft: '2px solid var(--cr)',
              borderRadius: '0 8px 8px 0'
            }}>
              <div className="avatar avatar-sm" style={{ marginTop: 1 }}>
                {MEMBERS.find(m => m.id === p.memberId)?.initials || '??'}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--tu)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  {p.who} · <span style={{ color: p.type === 'intercession' ? 'var(--go)' : 'var(--cr)' }}>{p.type}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--td)', marginTop: 2 }}>{p.text}</div>
                <div style={{ fontSize: 11, color: 'var(--tu)', marginTop: 4 }}>{p.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
