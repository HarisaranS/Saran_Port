import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import CtfWins from './pages/CtfWins';
import Achievements from './pages/Achievements';
import Writeups from './pages/Writeups';
import Resume from './pages/Resume';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/ctf-wins" element={<CtfWins />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/writeups" element={<Writeups />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
