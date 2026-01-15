import React from 'react';
import './Page.css';

const Home: React.FC = () => {
  return (
    <div className="page">
      <div className="page-content" data-testid="home-wrapper">
        <h1 className="page-title">Bienvenido a la Página de Inicio</h1>
        <p className="page-description">
          Esta es una aplicación React simple con Webpack, lista para ser
          desplegada en Vercel.
        </p>
        <div className="page-features" data-testid="features-wrapper">
          <div className="feature-card">
            <h3>⚛️ React</h3>
            <p>Construido con React 18</p>
          </div>
          <div className="feature-card">
            <h3>📦 Webpack</h3>
            <p>Configurado con Webpack 5</p>
          </div>
          <div className="feature-card">
            <h3>🚀 Vercel</h3>
            <p>Listo para deployment</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
