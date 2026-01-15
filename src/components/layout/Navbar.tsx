import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link data-testid="link-home" to="/" className="navbar-logo">
          Sample App
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link data-testid="link-inicio" to="/" className="navbar-link">
              Home
            </Link>
          </li>
          <li>
            <Link data-testid="link-about" to="/about" className="navbar-link">
              About
            </Link>
          </li>
          <li>
            <Link data-testid="link-customers" to="/customers" className="navbar-link">
              Customers
            </Link>
          </li>
          <li>
            <Link data-testid="link-sign-up" to="/sign-up" className="navbar-link">
              Sign Up
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
