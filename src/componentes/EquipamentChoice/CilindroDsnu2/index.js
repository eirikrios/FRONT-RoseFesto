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
            Atuador Normalizado DSBC 40-180-PPV
          </p>
          <p className={styles.editableTextSubtitle} contentEditable="true">
            Diâmetro do êmbolo: 40 mm

            Curso: 180 mm
            Área efetiva do pistão: 1256 mm²
            Força teórica (a 6 bar):
            Avanço ≈ 754 N
            Recuo ≈ 678 N
            Pressão de operação: 1 a 12 bar
            Velocidade de operação: 0.1 a 1.5 m/s
            Amortecimento: PPV (pneumático regulável em ambas extremidades)
          </p>
        </div>


      </div>
    </section>
  );
};

export default CilindroDsnu2;
