// src/componentes/WelcomePage.js
import React from 'react';
import FundoBranco from '../../assets/FundoBranco.png';
import './WelcomePage.css';

const WelcomePage = () => {
  return (
    <section
      id="welcome"
      className="welcome-section"
      style={{ backgroundImage: `url(${FundoBranco})` }}
    >
      {/* Parte de cima (65% da tela) */}
      <div className="top-section">
        <h2 className="fade-in delay-1">
          Bem-vindo ao Nosso Sistema!
        </h2>
        <p className="fade-in delay-2">
          Descubra o futuro do monitoramento em tempo real com nossa solução inovadora.
        </p>
        <a
          href="#equipament-section"
          onClick={(e) => {
            e.preventDefault();
            const section = document.querySelector('#equipament-section');
            section.scrollIntoView({ behavior: 'smooth' });
          }}
          className="fade-in delay-3 start-button"
        >
          Começar
        </a>
      </div>

      {/* Parte de baixo (35% da tela) */}
      <div className="info-box">
        <p className="fade-in delay-4">
          Este sistema foi desenvolvido para otimizar a sua experiência de monitoramento em tempo real,
          trazendo tecnologia avançada para o seu dia a dia.
        </p>
      </div>
    </section>
  );
};

export default WelcomePage;
