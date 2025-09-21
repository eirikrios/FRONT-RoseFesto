// src/componentes/Cylinder2Chart.js
import React from 'react';
import CylinderHistoryChart from '../../CylinderHistoryChart';

const Cylinder2Chart = ({ status }) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-xl w-full text-center">
      <CylinderHistoryChart 
        title="Histórico Cilindro 2" 
        tagAvancado="Avancado_2S2" 
        tagRecuado="Recuado_2S1"
        value={status} 
      />
    </div>
  );
};

export default Cylinder2Chart;
