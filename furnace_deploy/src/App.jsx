import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard  from './pages/Dashboard'
import Members    from './pages/Members'
import Messages   from './pages/Messages'
import Curriculum from './pages/Curriculum'
import Prayer     from './pages/Prayer'
import Journal    from './pages/Journal'
import Progress   from './pages/Progress'

export default function App() {
  const [role, setRole] = useState('mentor')
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar role={role} setRole={setRole} />
        <main className="main-area">
          <Routes>
            <Route path="/"           element={<Dashboard role={role} />} />
            <Route path="/members"    element={<Members />} />
            <Route path="/messages"   element={<Messages role={role} />} />
            <Route path="/curriculum" element={<Curriculum role={role} />} />
            <Route path="/prayer"     element={<Prayer />} />
            <Route path="/journal"    element={<Journal />} />
            <Route path="/progress"   element={<Progress />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
