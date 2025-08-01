import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container, CssBaseline } from '@mui/material';
import CustomAppBar from './components/CustomAppBar';
import Landing from './pages/Landing';
import Projects from './pages/Projects';
import About from './pages/About';

const App: React.FC = () => {
  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
        <CssBaseline />
        <CustomAppBar />
        
        <Container maxWidth="lg" sx={{ paddingTop: 2, paddingBottom: 4 }}>
          <Routes>
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/" element={<Landing />} />
          </Routes>
        </Container>
      </div>
    </Router>
  );
};

export default App; 