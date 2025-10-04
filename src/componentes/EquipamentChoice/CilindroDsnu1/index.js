import React from 'react';
import styles from './CilindroDsnu1.module.css'; 
import Cilindro1 from '../../../assets/Cilindro1.webp';

const CilindroDsnu1 = ({ onClick }) => { // recebe uma função onClick
  return (
    <section>
      <div 
        className={styles.mainContentWrapper} 
        onClick={onClick} 
        style={{ cursor: 'pointer' }} // muda o cursor para indicar que é clicável
      >
        <div className={styles.textColumn}> 
          <p className={styles.editableTextTitle} contentEditable="true">
            Atuador Redondo DSNU 20-100-PPV
          </p>
          <p className={styles.editableTextSubtitle} contentEditable="true">
            Diâmetro do êmbolo: 20 mm
            Curso: 100 mm
            Área efetiva do pistão: 314 mm²
            Força teórica (a 6 bar):
            Avanço ≈ 188 N
            Recuo ≈ 162 N
            Pressão de operação: 1 a 10 bar
            Velocidade de operação: 0.1 a 1.0 m/s
            Amortecimento: PPV (pneumático regulável em ambas extremidades)
          </p>
        </div>

        <div className={styles.imageColumn}>
          <img 
            src={Cilindro1} 
            alt="Imagem ao lado dos textos" 
            className={styles.responsiveImage} 
          />
        </div>
      </div>
    </section>
  );
};

export default CilindroDsnu1;
