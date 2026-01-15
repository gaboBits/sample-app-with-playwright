import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Customers from './pages/Customers';
import SignUp from './pages/SignUp';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Navbar data-testid="navbar-wrapper" />
        <main data-testid="main-app-wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/sign-up" element={<SignUp />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
