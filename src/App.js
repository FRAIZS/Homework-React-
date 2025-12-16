// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Weather from './pages/Weather';
import Exchange from './pages/Exchange';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <Link to="/">Главная</Link>
          <Link to="/weather">Погода</Link>
          <Link to="/exchange">Курсы валют</Link>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/exchange" element={<Exchange />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;