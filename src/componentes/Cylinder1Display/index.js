import React, { useRef } from 'react';
import Cylinder1Status from './Cylinder1Status';
import CylinderHistoryChart from '../CylinderHistoryChart';
import CylinderValveChart from '../CylinderValveChart';
import CylinderReport from '../CylinderReport';

const Cylinder1Display = () => {
  const chartsRef = useRef(null); // referencia para os gráficos

  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
      <Cylinder1Status />

      {/* Container que engloba os gráficos para PDF */}
      <div ref={chartsRef}>
        <div className="mt-6 bg-white rounded-lg p-6 shadow-xl w-full text-center">
          <CylinderHistoryChart 
            title="Histórico Cilindro 1"
            tagAvancado="Avancado_1S2"
            tagRecuado="Recuado_1S1"
          />
        </div>

        <CylinderValveChart
          title="Cilindro 1"
          tagV1="V1_12"
          tagV2="V1_14"
        />
      </div>

      {/* Botão apenas */}
      <CylinderReport chartsRef={chartsRef} cylinderTitle="DSNU 1" cylinderStatus="AVANÇADO" />
    </div>
  );
};

export default Cylinder1Display;
