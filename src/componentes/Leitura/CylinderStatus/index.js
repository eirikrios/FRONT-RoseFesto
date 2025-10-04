import React from 'react';
import styles from './CylinderStatus.module.css'; 
import image from '../../../assets/image.png';

const CylinderStatus = () => {
  return (
    <section>
      <div className={styles.mainContentWrapper}> 
        <div className={styles.imageColumn}>
          <img 
            src={image} 
            alt="Imagem ao lado dos textos" 
            className={styles.responsiveImage} 
          />
        </div>

        <div className={styles.textColumn}> 
          <p className={styles.editableTextTitle} contentEditable="true">
            Atuador
          </p>
          <p className={styles.editableTextSubtitle} contentEditable="true">
            Posição da Haste:
          </p>
          <p className={styles.editableTextSubtitle} contentEditable="true">
            Velocidade Média de Funcionamento:  
          </p>
        </div>


      </div>
    </section>
  );
};

export default CylinderStatus;
