import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/home';
import Sweets from './Pages/sweets';
import Snacks from './Pages/snacks';
import PeanutButter from './Pages/peanut-butter';
import Powders from './Pages/powders';
import About from './Pages/about';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sweets" element={<Sweets />} />
          <Route path="/snacks" element={<Snacks />} />
          <Route path="/peanut-butter" element={<PeanutButter />} />
          <Route path="/powders" element={<Powders />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
