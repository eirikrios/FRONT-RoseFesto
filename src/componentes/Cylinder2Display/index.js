import React, { useRef } from 'react';
import Cylinder2Status from './Cylinder2Status';
import CylinderHistoryChart from '../CylinderHistoryChart';
import CylinderValveChart from '../CylinderValveChart';
import CylinderReport from '../CylinderReport';

const Cylinder2Display = () => {
  const chartsRef = useRef(null); // referencia para os gráficos

  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
      {/* Status com imagem, título e velocidade */}
      <Cylinder2Status />

      {/* Container para os gráficos que será exportado */}
      <div ref={chartsRef}>
        <div className="mt-6 bg-white rounded-lg p-6 shadow-xl w-full text-center">
          <CylinderHistoryChart 
            title="Histórico Cilindro 2"
            tagAvancado="Avancado_2S2"
            tagRecuado="Recuado_2S1"
          />
        </div>

        {/* Gráfico das válvulas */}
        <CylinderValveChart
          title="Cilindro 2"
          tagV1="V2_12"
          tagV2="V2_14"
        />
      </div>

      {/* Botão de PDF */}
      <CylinderReport chartsRef={chartsRef} cylinderTitle="DSNU 2" cylinderStatus="AVANÇADO" />
    </div>
  );
};

export default Cylinder2Display;
