import { useState } from 'react'
import { JOURNAL_ENTRIES, MEMBERS } from '../data'
import { Plus, Save } from 'lucide-react'

const MOODS = ['Pressing In', 'Steady', 'Struggling', 'Breakthrough']

export default function Journal() {
  const [entries, setEntries] = useState(JOURNAL_ENTRIES)
  const [active, setActive] = useState(JOURNAL_ENTRIES[0])
  const [editing, setEditing] = useState(false)
  const [mood, setMood] = useState(JOURNAL_ENTRIES[0].mood)
  const [body, setBody] = useState(JOURNAL_ENTRIES[0].body)
  const [newMode, setNewMode] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newMentee, setNewMentee] = useState(MEMBERS[0].name)
  const [newScripture, setNewScripture] = useState('')
  const [newBody, setNewBody] = useState('')
  const [newMood, setNewMood] = useState('Steady')

  function selectEntry(e) {
    setActive(e); setEditing(false); setMood(e.mood); setBody(e.body); setNewMode(false)
  }

  function saveEntry() {
    setEntries(prev => prev.map(e => e.id === active.id ? { ...e, mood, body } : e))
    setEditing(false)
  }

  function createEntry() {
    if (!newBody.trim()) return
    const now = new Date()
    const date = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    const entry = {
      id: Date.now(), memberId: 99, mentee: newMentee,
      week: 'New Entry', title: newTitle || 'Session Note', date,
      mood: newMood, preview: newBody.slice(0, 50) + '...', scripture: newScripture, body: newBody
    }
    setEntries(prev => [entry, ...prev])
    setActive(entry); setMood(newMood); setBody(newBody)
    setNewMode(false); setNewTitle(''); setNewBody(''); setNewScripture('')
  }

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Journal Log</div>
          <div className="page-subtitle">{entries.length} session entries</div>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary btn-sm" onClick={() => { setNewMode(true); setActive(null) }}>
            <Plus size={13} /> New Entry
          </button>
        </div>
      </div>

      <div className="page-body">
        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 14, height: 'calc(100vh - 160px)' }}>
          {/* Entry List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto' }}>
            {entries.map(e => (
              <button key={e.id}
                onClick={() => selectEntry(e)}
                style={{
                  padding: '10px 12px', borderRadius: 10, border: `1px solid ${active?.id === e.id ? 'var(--cr)' : 'var(--cmd)'}`,
                  background: active?.id === e.id ? 'rgba(139,26,26,0.06)' : 'var(--cm)',
                  textAlign: 'left', cursor: 'pointer', borderLeft: active?.id === e.id ? '2px solid var(--cr)' : '1px solid var(--cmd)',
                  borderRadius: active?.id === e.id ? '0 10px 10px 0' : 10
                }}>
                <div style={{ fontSize: 10, color: 'var(--tu)' }}>{e.date} · {e.mentee}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--td)', marginTop: 2 }}>{e.title}</div>
                <div style={{ fontSize: 11, color: 'var(--tu)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.preview}</div>
              </button>
            ))}
          </div>

          {/* Editor */}
          <div className="card" style={{ overflowY: 'auto' }}>
            {newMode ? (
              <>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: 'var(--cr)', marginBottom: 14 }}>New Entry</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--tu)', marginBottom: 4 }}>Mentee</div>
                    <select value={newMentee} onChange={e => setNewMentee(e.target.value)} style={{ width: '100%' }}>
                      {MEMBERS.map(m => <option key={m.id}>{m.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--tu)', marginBottom: 4 }}>Title</div>
                    <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Session title..." style={{ width: '100%' }} />
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--tu)', marginBottom: 6 }}>Spiritual State</div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
                  {MOODS.map(m => (
                    <button key={m} className={`btn btn-sm ${newMood === m ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setNewMood(m)}>{m}</button>
                  ))}
                </div>
                <textarea value={newBody} onChange={e => setNewBody(e.target.value)} placeholder="Write your session notes..." style={{ width: '100%', height: 180, fontFamily: 'Playfair Display, serif', fontStyle: 'italic', marginBottom: 10 }} />
                <input value={newScripture} onChange={e => setNewScripture(e.target.value)} placeholder="Anchor scripture (e.g. Isaiah 58:13)" style={{ width: '100%', marginBottom: 12 }} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary" onClick={createEntry}><Save size={13} /> Save Entry</button>
                  <button className="btn btn-ghost" onClick={() => setNewMode(false)}>Cancel</button>
                </div>
              </>
            ) : active ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: 'var(--cr)' }}>{active.mentee} — {active.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--tu)', marginTop: 2 }}>{active.date} · {active.week}</div>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => setEditing(!editing)}>{editing ? 'Cancel' : 'Edit'}</button>
                </div>

                <div style={{ fontSize: 11, color: 'var(--tu)', marginBottom: 6 }}>Spiritual State</div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
                  {MOODS.map(m => (
                    <button key={m}
                      className={`btn btn-sm ${(editing ? mood : active.mood) === m ? 'btn-primary' : 'btn-ghost'}`}
                      onClick={() => editing && setMood(m)}
                      style={{ cursor: editing ? 'pointer' : 'default' }}>
                      {m}
                    </button>
                  ))}
                </div>

                {editing
                  ? <textarea value={body} onChange={e => setBody(e.target.value)} style={{ width: '100%', height: 200, fontFamily: 'Playfair Display, serif', fontStyle: 'italic', marginBottom: 12 }} />
                  : <div style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 14, color: 'var(--td)', lineHeight: 1.8, marginBottom: 14 }}>{active.body}</div>
                }

                {active.scripture && (
                  <div className="scripture-block">{active.scripture}</div>
                )}

                {editing && (
                  <button className="btn btn-primary mt-12" onClick={saveEntry}><Save size={13} /> Save</button>
                )}
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200, color: 'var(--tu)' }}>
                Select an entry or create a new one
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
