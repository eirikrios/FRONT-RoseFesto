import React from 'react';
import styles from './CilindroDsnu2.module.css'; 
import Cilindro2 from '../../../assets/Cilindro2.webp';

const CilindroDsnu2 = ({ onClick }) => { // recebe uma função onClick
  return (
    <section>
      <div 
        className={styles.mainContentWrapper} 
        onClick={onClick} 
        style={{ cursor: 'pointer' }} // muda o cursor para indicar que é clicável
      >

        <div className={styles.imageColumn}>
          <img 
            src={Cilindro2} 
            alt="Imagem ao lado dos textos" 
            className={styles.responsiveImage} 
          />
        </div>

        <div className={styles.textColumn}> 
          <p className={styles.editableTextTitle} contentEditable="true">
            Cilindro DSNU
          </p>
          <p className={styles.editableTextSubtitle} contentEditable="true">
            O cilindro DSNU da Festo é um atuador pneumático de dupla ação, normalizado conforme a norma ISO 6432, que se destaca por seu design redondo, compacto e flexível. Ele é amplamente utilizado em sistemas de automação industrial para realizar movimentos lineares de forma precisa e eficiente
          </p>
        </div>


      </div>
    </section>
  );
};

export default CilindroDsnu2;
