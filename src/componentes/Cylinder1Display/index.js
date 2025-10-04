import React, { useState, useRef } from 'react';
import Cylinder1Status from './Cylinder1Status';
import CylinderHistoryChart from '../CylinderHistoryChart';
import CylinderValveChart from '../CylinderValveChart';
import CylinderReport from '../CylinderReport';


const Cylinder1Display = () => {
  const chartsRef = useRef(null); // referencia para os gráficos

  const [corSemaforo, setCorSemaforo] = useState('VERDE');

  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-lg">

      <Cylinder1Status 
        corSemaforo={corSemaforo} 
        onCorSemaforoChange={setCorSemaforo} 
      />

      {/* Container que engloba os gráficos para PDF */}
      <div ref={chartsRef}>
        <div className="mt-6 bg-white rounded-lg p-6 shadow-xl w-full text-center">
          <CylinderHistoryChart 
            title="Histórico DSNU"
            tagAvancado="Avancado_1S2"
            tagRecuado="Recuado_1S1"
            corSemaforo={corSemaforo}
          />
        </div>

        <CylinderValveChart
          title="DSNU"
          tagV1="V1_12"
          tagV2="V1_14"
        />
      </div>

      {/* Botão apenas */}
      <CylinderReport chartsRef={chartsRef} cylinderTitle="DSNU" cylinderStatus="AVANÇADO" />
    </div>
  );
};

export default Cylinder1Display;
