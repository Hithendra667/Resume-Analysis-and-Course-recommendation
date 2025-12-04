import './App.css'
import { Routes, Route } from 'react-router-dom'
import Front from './Pages/Front'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import Home from './Pages/Home'
import Upload from './Pages/Upload'
import DashBoard from './Pages/DashBoard'
import SkillGap from "./Pages/SkillGap";
import GapAnalysis from "./Pages/GapAnalysis";




function App() {
 

  return (
    <>
      <Routes>
        <Route path="/" element={<Front />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/home" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/gap-analysis" element={<GapAnalysis />} />
      </Routes>
    </>
  )
}

export default App
