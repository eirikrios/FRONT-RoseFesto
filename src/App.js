// src/App.js
import React from 'react';
import Banner from './componentes/Banner';
import WelcomePage from './componentes/WelcomePage';
import EquipamentChoice from './componentes/EquipamentChoice';

function App() {
  return (
    <div className="App">
      <Banner />
      {/* Banner e WelcomePage juntos em uma tela inicial */}
      <WelcomePage />  

      {/* Seção de destino do scroll */}
      <div id="equipament-section">
        <EquipamentChoice />
      </div>
    </div>
  );
}

export default App;
