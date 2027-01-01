import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import CreatePrompt from './pages/CreatePrompt'
import Activate from './pages/Activate'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/create-account" element={<CreatePrompt />} />
        <Route path="/activate" element={<Activate />} />
      </Routes>
    </BrowserRouter>
  )
}
