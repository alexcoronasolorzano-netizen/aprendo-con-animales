import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import LunaChat from './components/LunaChat';
// Componentes temporales para las secciones
import Letras from './pages/Letras';
import Silabas from './pages/Silabas';
import Palabras from './pages/Palabras';
import Cuentitos from './pages/Cuentitos';
import Dibujo from './pages/Dibujo';

function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }} className="fade-in">
      <h1>¡Bienvenida a tu Mundo Mágico! ✨</h1>
      <h2>Elige una aventura arriba para empezar a aprender 🐾</h2>
      <img 
        src="https://api.dicebear.com/7.x/bottts/svg?seed=Luna&backgroundColor=FF9E9E" 
        alt="Mascota" 
        style={{ width: '200px', borderRadius: '24px', marginTop: '30px', boxShadow: 'var(--shadow-md)' }} 
        className="hover-bounce"
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="glass">
          <NavLink to="/letras" className={({ isActive }) => isActive ? "nav-item active" : "nav-item hover-bounce"}>
            <span className="emoji">🅰️</span>
            <span className="label">Letras</span>
          </NavLink>
          <NavLink to="/silabas" className={({ isActive }) => isActive ? "nav-item active" : "nav-item hover-bounce"}>
            <span className="emoji">🧩</span>
            <span className="label">Sílabas</span>
          </NavLink>
          <NavLink to="/palabras" className={({ isActive }) => isActive ? "nav-item active" : "nav-item hover-bounce"}>
            <span className="emoji">🦁</span>
            <span className="label">Palabras</span>
          </NavLink>
          <NavLink to="/cuentitos" className={({ isActive }) => isActive ? "nav-item active" : "nav-item hover-bounce"}>
            <span className="emoji">📖</span>
            <span className="label">Cuentitos</span>
          </NavLink>
          <NavLink to="/dibujo" className={({ isActive }) => isActive ? "nav-item active" : "nav-item hover-bounce"}>
            <span className="emoji">🎨</span>
            <span className="label">Dibujo</span>
          </NavLink>
        </nav>

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/letras" element={<Letras />} />
            <Route path="/silabas" element={<Silabas />} />
            <Route path="/palabras" element={<Palabras />} />
            <Route path="/cuentitos" element={<Cuentitos />} />
            <Route path="/dibujo" element={<Dibujo />} />
          </Routes>
        </main>

        <LunaChat />
      </div>
    </Router>
  );
}
