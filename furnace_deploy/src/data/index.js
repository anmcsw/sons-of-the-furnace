// Sons of the Furnace — Core Data

export const MENTEE_TIERS = [
  { year: 1, name: 'The Son',        theme: 'Entry — received into the covenant family',                    color: '#8B1A1A', verse: '2 Timothy 2:15' },
  { year: 2, name: 'The Servant',    theme: 'Obedience before authority — doing before leading',            color: '#7A3B10', verse: 'Proverbs 27:17' },
  { year: 3, name: 'The Brother',    theme: 'Covenant fellowship — iron sharpening iron',                  color: '#6B4A1A', verse: 'Hebrews 8:10'    },
  { year: 4, name: 'The Prophet',    theme: 'Voice and prophetic understanding of the times',               color: '#4A5C1A', verse: 'Amos 3:7'        },
  { year: 5, name: 'The King',       theme: 'Leadership, dominion, and community building',                 color: '#1A4A5C', verse: 'Isaiah 54:17'    },
  { year: 6, name: 'The Mighty Man', theme: "Endurance under sustained fire — David's mighty men",          color: '#2C1A5C', verse: 'James 1:4'       },
  { year: 7, name: 'The Sent One',   theme: 'Commissioned, released, and sent into purpose',               color: '#5C1A3A', verse: 'Deuteronomy 15:1'},
];

export const MENTOR_TIERS = [
  { year: 1, name: 'The Seer',       theme: 'Learning to see what others cannot — discernment',            color: '#8B1A1A', verse: '1 Timothy 3:2'   },
  { year: 2, name: 'The Teacher',    theme: 'First mentee assignment under elder supervision',              color: '#7A3B10', verse: 'Titus 2:7'       },
  { year: 3, name: 'The Strong One', theme: 'Deepening and hardening the craft under pressure',            color: '#6B4A1A', verse: 'Proverbs 27:17'  },
  { year: 4, name: 'The Voice',      theme: 'Public teaching, doctrine, and written instruction',          color: '#4A5C1A', verse: 'Isaiah 55:11'    },
  { year: 5, name: 'The Overseer',   theme: 'Elder oversight, governance, and community order',            color: '#1A4A5C', verse: '1 Peter 5:2'     },
  { year: 6, name: 'The Pillar',     theme: 'Immovable — sustaining the assembly under weight',            color: '#2C1A5C', verse: 'Galatians 6:9'   },
  { year: 7, name: 'The Elder',      theme: 'Fully commissioned — the furnace cycle continues',            color: '#5C1A3A', verse: 'John 20:21'      },
];

export const MENTEE_MONTHS = {
  1: [
    { m: 1,  title: 'Who Is Yah?',                          scripture: 'Exodus 3:14',        milestones: ['Name study completed', 'Prayer journal started', 'Sabbath commitment made'] },
    { m: 2,  title: 'Who Am I? — Covenant Identity',        scripture: 'Deuteronomy 7:6',    milestones: ['Lineage study done', 'Identity statement written'] },
    { m: 3,  title: 'The Word Is the Foundation',           scripture: 'Psalm 119:105',      milestones: ['Daily reading plan set', 'Study Bible acquired'] },
    { m: 4,  title: 'The Law Still Stands — Torah 101',     scripture: 'Matthew 5:17',       milestones: ['Colossians 2:14 researched', 'Law journal entry written'] },
    { m: 5,  title: 'The Sabbath — Sign of Covenant',       scripture: 'Ezekiel 20:12',      milestones: ['First full Sabbath kept', 'Sabbath reflection written'] },
    { m: 6,  title: 'Clean Eating — The Body as Temple',    scripture: 'Leviticus 11:44',    milestones: ['Dietary audit done', 'Pantry cleared'] },
    { m: 7,  title: 'Prayer — Entering the Throne Room',    scripture: 'Daniel 6:10',        milestones: ['3x daily prayer started', 'First fast completed'] },
    { m: 8,  title: 'The Deceitful Mind — Warfare Pt 1',    scripture: 'Jeremiah 17:9',      milestones: ['Stronghold inventory done', '2 Cor 10:4-5 studied'] },
    { m: 9,  title: 'Spiritual Warfare Pt 2 — Taking Ground', scripture: 'Ephesians 6:11',  milestones: ['Warfare prayer written', 'Weekly fast established'] },
    { m: 10, title: 'Accountability — Iron Sharpens Iron',  scripture: 'Proverbs 27:17',     milestones: ['Accountability partner named', 'Check-ins started'] },
    { m: 11, title: 'The Tongue — Life and Death',          scripture: 'Proverbs 18:21',     milestones: ['30-day tongue fast done', 'Confession list written'] },
    { m: 12, title: 'Year 1 Assessment — The Son Proven',   scripture: 'Lamentations 3:40', milestones: ['Written testimony done', 'Mentor sign-off received', 'Covenant renewed'] },
  ],
  2: [
    { m: 1,  title: 'Who Is Israel? — The 12 Tribes',       scripture: 'Amos 3:2',           milestones: ['Tribe research done', 'Heritage documented'] },
    { m: 2,  title: 'Deuteronomy 28 — The Curses as Proof', scripture: 'Deuteronomy 28:15',  milestones: ['Historical timeline built', 'Written reflection done'] },
    { m: 3,  title: 'The Prophets Speak — Isaiah Survey',   scripture: 'Isaiah 11:11',       milestones: ['Isaiah read', 'Key chapters outlined'] },
    { m: 4,  title: 'Jeremiah & Ezekiel — Restoration',     scripture: 'Ezekiel 37:4',       milestones: ['Ezekiel 37 memorized in outline', 'Repentance prayer written'] },
    { m: 5,  title: 'Daniel — Reading Events Prophetically',scripture: 'Daniel 2:44',        milestones: ['Empire chart built', 'Events mapped to Daniel'] },
    { m: 6,  title: 'Revelation 13 — The Beast System',     scripture: 'Revelation 13:7',    milestones: ['Rev 13 studied', 'Separation plan written'] },
    { m: 7,  title: 'Manhood Pt 1 — Headship & Covering',   scripture: 'Ephesians 5:23',     milestones: ['Family structure reviewed', 'Headship declaration written'] },
    { m: 8,  title: 'Manhood Pt 2 — Training Children',     scripture: 'Deuteronomy 6:7',    milestones: ['Family devotional started', "Children's study plan written"] },
    { m: 9,  title: 'Financial Stewardship — Firstfruits',  scripture: 'Malachi 3:10',       milestones: ['Budget created', 'Firstfruits commitment made'] },
    { m: 10, title: 'Community — The Ekklesia Model',       scripture: 'Acts 2:44',          milestones: ['Community commitment made', 'Service role identified'] },
    { m: 11, title: 'The Feasts — Appointed Times Survey',  scripture: 'Leviticus 23:2',     milestones: ['Feast calendar created', 'First feast observed'] },
    { m: 12, title: 'Year 2 Assessment — The Servant Tested', scripture: 'Job 23:10',        milestones: ['Written testimony done', 'Mentor sign-off received', 'Identity declaration made'] },
  ],
};

export const MEMBERS = [
  { id: 1, name: 'Marcus B.',  initials: 'MB', track: 'mentee', tier: 'The Servant',    year: 2, month: 8,  status: 'active',    joined: 'Jan 2024', prayers: 5,  journal: 12, progress: 73 },
  { id: 2, name: 'David L.',   initials: 'DL', track: 'mentee', tier: 'The Brother',    year: 3, month: 4,  status: 'active',    joined: 'Sep 2023', prayers: 8,  journal: 22, progress: 91 },
  { id: 3, name: 'Elijah W.',  initials: 'EW', track: 'mentee', tier: 'The Son',        year: 1, month: 3,  status: 'active',    joined: 'Mar 2024', prayers: 3,  journal: 5,  progress: 40 },
  { id: 4, name: 'Josiah R.',  initials: 'JR', track: 'mentee', tier: 'The Prophet',    year: 4, month: 2,  status: 'active',    joined: 'Jun 2022', prayers: 12, journal: 38, progress: 100 },
  { id: 5, name: 'Isaiah T.',  initials: 'IT', track: 'mentee', tier: 'The Son',        year: 1, month: 1,  status: 'active',    joined: 'May 2024', prayers: 1,  journal: 2,  progress: 12 },
  { id: 6, name: 'Nathan P.',  initials: 'NP', track: 'mentor', tier: 'The Teacher',   year: 2, month: 7,  status: 'active',    joined: 'Jan 2022', prayers: 15, journal: 45, progress: 80 },
  { id: 7, name: 'Samuel K.',  initials: 'SK', track: 'mentor', tier: 'The Strong One', year: 3, month: 2,  status: 'active',    joined: 'Jan 2021', prayers: 20, journal: 60, progress: 95 },
];

export const PRAYER_REQUESTS = [
  { id: 1, memberId: 1, who: 'Marcus B.',  type: 'personal',     text: 'Strength to keep the Sabbath fully despite job pressure. Fear of man is real.',                    date: 'Apr 28', status: 'active' },
  { id: 2, memberId: 2, who: 'David L.',   type: 'intercession', text: 'Family reconciliation — his father is unsaved and hostile to the truth.',                         date: 'Apr 20', status: 'active' },
  { id: 3, memberId: 3, who: 'Elijah W.',  type: 'personal',     text: 'Clarity on his calling. Feeling pulled between ministry and business.',                            date: 'May 1',  status: 'active' },
  { id: 4, memberId: 4, who: 'Josiah R.',  type: 'intercession', text: 'Wife coming into covenant understanding. Praying for unity in the home.',                          date: 'Mar 15', status: 'answered' },
  { id: 5, memberId: 1, who: 'Marcus B.',  type: 'intercession', text: 'Financial breakthrough — creditors pressing. Believing Philippians 4:19.',                         date: 'Apr 5',  status: 'answered' },
  { id: 6, memberId: 5, who: 'Isaiah T.',  type: 'personal',     text: 'New to the walk — asking for wisdom as foundations are laid.',                                      date: 'May 3',  status: 'active' },
];

export const JOURNAL_ENTRIES = [
  { id: 1, memberId: 1, mentee: 'Marcus B.', week: 'Year 2, Month 8', title: 'Sabbath & Fear of Man',     date: 'May 3',  mood: 'Pressing In', preview: 'Deep conviction about the Sabbath this week...', scripture: 'Isaiah 58:13-14', body: 'Brother Marcus demonstrated deep conviction about the Sabbath this week. He acknowledged the hold his job has over him and identified fear of man as the root. We prayed together over Proverbs 29:25. Assignment: fast from phone on Sabbath and record what Yah speaks.' },
  { id: 2, memberId: 1, mentee: 'Marcus B.', week: 'Year 2, Month 7', title: 'Identity in the Covenant', date: 'Apr 26', mood: 'Breakthrough',  preview: 'Breakthrough on Romans 11 understanding...',     scripture: 'Romans 11:17',   body: 'Remarkable session. Marcus connected his personal history to the Deuteronomy 28 curses for the first time and broke down. This is the moment — when the Word becomes personal. He is ready to go deeper into Year 2 identity content.' },
  { id: 3, memberId: 2, mentee: 'David L.',   week: 'Year 3, Month 4', title: 'Approaching the Father',   date: 'May 1',  mood: 'Steady',       preview: 'Confronted insecurity about prayer...',           scripture: 'Romans 8:15',    body: 'David is a strong student but struggles with intimacy in prayer. He approaches Yah academically but not as a son. Assigned Isaiah 64:8 as meditation and asked him to pray aloud for 15 minutes daily this week with no agenda — just relationship.' },
  { id: 4, memberId: 3, mentee: 'Elijah W.',  week: 'Year 1, Month 3', title: 'First Session Notes',      date: 'Apr 20', mood: 'Struggling',   preview: 'Raw. Hungry. Needs foundations laid...',          scripture: 'Psalm 119:105',  body: 'Elijah is raw but hungry. He has been deceived by prosperity gospel for years. The foundation must be rebuilt from the ground up. Starting with the Name, then the Law. He resisted initially but by end of session was asking good questions. Good sign.' },
];

export const MESSAGES = [
  { id: 1, from: 'Marcus B.', fromId: 1, to: 'Mentor', text: 'Brother, I\'ve been struggling with keeping the Sabbath fully. Work keeps calling me in. Can you help me understand how to hold the line?', time: 'Sat 9:14 AM', type: 'mentee', tags: ['accountability', 'study'] },
  { id: 2, from: 'AI',        fromId: 0, to: 'Mentor', text: 'Suggested reply referencing Isaiah 58:13-14 on honoring the Sabbath. Marcus has mentioned boundary issues in Week 2 as well. Consider assigning the Ezekiel 20:12 meditation.', time: 'AI suggestion', type: 'ai', scripture: 'Isaiah 58:13 — "call the sabbath a delight"' },
  { id: 3, from: 'Mentor',    fromId: 99, to: 'Marcus B.', text: 'Brother Marcus — this is exactly what Yah is refining in you. The Sabbath is a sign between Him and His people. Isaiah 58:13 tells us to call it a delight, not a burden. Your job is not your master — Yah is.', time: 'Sat 9:22 AM', type: 'mentor' },
  { id: 4, from: 'Marcus B.', fromId: 1, to: 'Mentor', text: 'Thank you brother. I needed that. I\'ll read through Isaiah 58 tonight and bring my notes to Thursday\'s session.', time: 'Sat 9:31 AM', type: 'mentee' },
];
