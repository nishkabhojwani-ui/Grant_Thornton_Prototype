import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import TrainerHub from './pages/TrainerHub'
import CRMPipeline from './pages/CRMPipeline'
import Calendar from './pages/Calendar'
import MIS from './pages/MIS'

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex h-screen bg-gray-50">
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <Routes>
              <Route path="/" element={<><Topbar title="Dashboard — April 2025" /><Dashboard /></>} />
              <Route path="/projects" element={<><Topbar title="Projects" /><Projects /></>} />
              <Route path="/project/:id" element={<><Topbar title="Project Details" /><ProjectDetail /></>} />
              <Route path="/trainer-hub" element={<><Topbar title="Trainer Hub" /><TrainerHub /></>} />
              <Route path="/crm" element={<><Topbar title="CRM Pipeline" /><CRMPipeline /></>} />
              <Route path="/calendar" element={<><Topbar title="Training Calendar" /><Calendar /></>} />
              <Route path="/mis" element={<><Topbar title="MIS & Reports" /><MIS /></>} />
            </Routes>
          </div>
        </div>
      </Router>
    </AppProvider>
  )
}

export default App
