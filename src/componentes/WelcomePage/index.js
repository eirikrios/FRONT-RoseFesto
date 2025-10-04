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
          Bem-vindo ao Digital Twin Festo!
        </h2>
        <p className="fade-in delay-2">
          Descubra o futuro do monitoramento e simulação em tempo real com a solução Digital Twin Rose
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
          O Digital Twin foi desenvolvido para monitorar e prever falhas de um sistema por meio de uma simulação,
           possibilitando uma manutenção preventiva antes das falhas e, consequentemente, menores interrupções na linha de produção.
        </p>
      </div>
    </section>
  );
};

export default WelcomePage;
