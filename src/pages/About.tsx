import React from 'react';
import './Page.css';

const About: React.FC = () => {
  return (
    <div className="page">
      <div className="page-content" data-testid="about-wrapper">
        <h1 className="page-title">Acerca de</h1>
        <p className="page-description">
          Esta es la segunda página de la aplicación. Aquí puedes agregar
          información sobre tu proyecto o aplicación.
        </p>
        <div className="about-info">
          <h2>Características</h2>
          <ul className="info-list" data-testid="list-wrapper">
            <li>✅ TypeScript para type safety</li>
            <li>✅ React Router para navegación</li>
            <li>✅ Webpack para bundling</li>
            <li>✅ Configuración optimizada para producción</li>
            <li>✅ Listo para Vercel</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
