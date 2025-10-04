import React, { useState, useEffect } from 'react';
import styles from './CylinderStatus.module.css'; 
import Cilindro2_SolidWorks from '../../../assets/Cilindro2_SolidWorks.jpg';
import Modelo3D_DSBC from '../../../../src/componentes/Modelo3D_DSBC';

const Cylinder2Status = () => {
  const [status, setStatus] = useState("EM CURSO");
  const [velocidadeMedia, setVelocidadeMedia] = useState("—"); // espaço reservado para velocidade

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/cylinder/status");
        const data = await response.json();
        setStatus(data.statusCilindro2); // ou data.statusCilindro2, conforme o cilindro
        setVelocidadeMedia(data.velocidadeMedia || "—"); // se o backend fornecer
      } catch (error) {
        console.error("Erro ao buscar o status do atuador:", error);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 3000); // atualiza a cada 3s
    return () => clearInterval(interval);
  }, []);

  // Define a cor do status
  const getColor = () => {
    if (status === 'AVANÇADO') return '#10B981';
    if (status === 'RECUADO') return '#EF4444';
    return '#6B7280';
  };

  return (
    <section>
      <div className={styles.mainContentWrapper}> 

           <div className={styles.imageColumn}>
              <Modelo3D_DSBC />
            </div>

        <div className={styles.textColumn}> 
          <p className={styles.editableTextTitle}>
            Atuador Normalizado DSBC
          </p>
          <p className={styles.editableTextSubtitle}>
            Posição da Haste: <span style={{ color: getColor(), fontWeight: 'bold' }}>{status}</span>
          </p>
          <p className={styles.editableTextSubtitle}>
            Velocidade Média de Funcionamento: <span style={{ fontWeight: 'bold' }}>{velocidadeMedia}</span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default Cylinder2Status;
