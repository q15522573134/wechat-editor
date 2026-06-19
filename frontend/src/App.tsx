import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Workbench from './pages/Workbench'
import AIWrite from './pages/AIWrite'
import Editor from './pages/Editor'
import LongImage from './pages/LongImage'
import Settings from './pages/Settings'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Workbench />} />
          <Route path="write" element={<AIWrite />} />
          <Route path="editor" element={<Editor />} />
          <Route path="image" element={<LongImage />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
