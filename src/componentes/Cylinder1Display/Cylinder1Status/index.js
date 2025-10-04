import React, { useState, useEffect, useRef } from 'react';
import styles from './CylinderStatus.module.css';
import Ciindro1SolidWorks from '../../../assets/Ciindro1SolidWorks.webp';

const Cylinder1Status = () => {
  const [status, setStatus] = useState('EM CURSO');
  const [Pressao, setPressao] = useState('—');

  // textos prontos para exibição
  const [velAvanco, setVelAvanco] = useState('—');     // apenas avanço
  const [velCiclo, setVelCiclo] = useState('—');       // ida+volta (ciclo)

  // Novo estado para controlar a cor do semáforo na UI
  const [corSemaforo, setCorSemaforo] = useState('VERDE')

  const prevStatusRef = useRef(null);
  const avancosRef = useRef([]); // timestamps (ms) de cada transição para AVANÇADO

  // Ref para armazenar a lógica e o estado do semáforo sem causar re-renderizações
  const semaforoRef = useRef({
    // --- Configurações do Semáforo (ajuste conforme necessário) ---
    VELOCIDADE_NORMAL_CMS: 10.0, // cm/s
    TOLERANCIA_VERDE: 0.3, // ±30%
    TOLERANCIA_AMARELO: 0.6, // ±60%
    LIMITE_ANOMALIAS: 3, // 3 leituras ruins consecutivas para ficar vermelho

    // --- Estado interno ---
    contadorAnomalias: 0,
  });

  // Função para calcular os limites de velocidade
  const calcularLimitesSemaforo = () => {
    const config = semaforoRef.current;
    const normal = config.VELOCIDADE_NORMAL_CMS;
    return {
      verdeInf: normal * (1 - config.TOLERANCIA_VERDE),
      verdeSup: normal * (1 + config.TOLERANCIA_VERDE),
      amareloInf: normal * (1 - config.TOLERANCIA_AMARELO),
      amareloSup: normal * (1 + config.TOLERANCIA_AMARELO),
    };
  };

  // converte avanços/10s em velocidades lineares
  const calcularVelocidadeMedia = () => {
    const agora = Date.now();
    const JANELA_MS = 10000;

    // mantém apenas os avanços dentro da janela de 10s
    avancosRef.current = avancosRef.current.filter((t) => t >= agora - JANELA_MS);

    const qtdAvancos10s = avancosRef.current.length;

    // Distâncias:
    // - Apenas avanço: 0.10 m por avanço
    // - Ciclo (ida+volta): 0.20 m por avanço (assumindo recuo emparelhado)
    const distAvanco_m = qtdAvancos10s * 0.10;
    const distCiclo_m = qtdAvancos10s * 0.20;

    // Velocidades (m/s) na janela de 10s
    const vAvanco_ms = distAvanco_m / 10; // m/s
    const vCiclo_ms = distCiclo_m / 10; // m/s
    // Formata em cm/s e m/s
    const fmt = (v_ms) => `${(v_ms * 100).toFixed(2)} cm/s (${v_ms.toFixed(3)} m/s)`;

    setVelAvanco(fmt(vAvanco_ms));
    setVelCiclo(fmt(vCiclo_ms));


    // --- LÓGICA DO SEMÁFORO INTEGRADA AQUI ---
    const velocidadeAtual_cms = vCiclo_ms * 100;
    const semaforo = semaforoRef.current;
    const limites = calcularLimitesSemaforo();

    // 1. Verifica se a leitura é uma anomalia (fora da tolerância amarela)
    if (velocidadeAtual_cms < limites.amareloInf || velocidadeAtual_cms > limites.amareloSup) {
      semaforo.contadorAnomalias += 1;
    } else {
      semaforo.contadorAnomalias = 0; // Zera o contador se a velocidade voltar ao normal
    }

    // 2. Define a cor do semáforo com base nas regras
    let novaCor;
    if (semaforo.contadorAnomalias >= semaforo.LIMITE_ANOMALIAS) {
      novaCor = 'VERMELHO';
    } else if (velocidadeAtual_cms >= limites.verdeInf && velocidadeAtual_cms <= limites.verdeSup) {
      novaCor = 'VERDE';
    } else {
      novaCor = 'AMARELO';
    }

    // 3. Atualiza o estado do React apenas se a cor mudar
    if (novaCor !== corSemaforo) {
      setCorSemaforo(novaCor);
    }
  };

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/cylinder/status');
        const data = await response.json();

        const novoStatus = data.statusCilindro1 || data.status || status;
        setStatus(novoStatus);

        if (data.pressaoAtual !== undefined && data.pressaoAtual !== null) {
          setPressao(String(data.pressaoAtual));
        }

        // Detecta transição para AVANÇADO
        if (novoStatus === 'AVANÇADO' && prevStatusRef.current !== 'AVANÇADO') {
          avancosRef.current.push(Date.now());
        }
        prevStatusRef.current = novoStatus;
      } catch (error) {
        console.error('Erro ao buscar o status atuador:', error);
      }
    };

    // inicial
    fetchStatus();
    calcularVelocidadeMedia();

    // loops
    const intervalFetch = setInterval(fetchStatus, 3000);  // atualiza status a cada 3s
    const intervalVel = setInterval(calcularVelocidadeMedia, 10000); // recalcula a cada 10s

    return () => {
      clearInterval(intervalFetch);
      clearInterval(intervalVel);
    };
  }, []); // monta/desmonta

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
          <img
            src={Ciindro1SolidWorks}
            alt="Imagem do atuador"
            className={styles.responsiveImage}
          />
        </div>

        <div className={styles.textColumn}>
          <p className={styles.editableTextTitle}>Atuador Redondo DSNU</p>

          <p className={styles.editableTextSubtitle}>
            Posição da Haste:{' '}
            <span style={{ color: getColor(), fontWeight: 'bold' }}>{status}</span>
          </p>

          <p className={styles.editableTextSubtitle}>
            Pressão atual <span style={{ fontWeight: 'bold' }}>{Pressao}</span>
          </p>

          <p className={styles.editableTextSubtitle}>
            Velocidade (apenas avanço):{' '}
            <span style={{ fontWeight: 'bold' }}>{velAvanco}</span>
          </p>

          <p className={styles.editableTextSubtitle}>
            Velocidade (ida + volta):{' '}
            <span style={{ fontWeight: 'bold' }}>{velCiclo}</span>
          </p>
        </div>
        <div className={styles.semaforo}>
          Inconsistência
          <div className={`${styles.luz} ${styles.vermelho} ${corSemaforo === 'VERMELHO' ? styles.acesa : ''}`}></div>
          Atenção
          <div className={`${styles.luz} ${styles.amarelo} ${corSemaforo === 'AMARELO' ? styles.acesa : ''}`}></div>
          Normal
          <div className={`${styles.luz} ${styles.verde} ${corSemaforo === 'VERDE' ? styles.acesa : ''}`}></div>
        </div>
      </div>
    </section>
  );
};

export default Cylinder1Status;
