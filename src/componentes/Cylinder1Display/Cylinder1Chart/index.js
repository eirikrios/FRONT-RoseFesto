// src/componentes/Cylinder2Chart.js
import React from 'react';
import CylinderHistoryChart from '../../CylinderHistoryChart';

const Cylinder1Chart = ({ status }) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-xl w-full text-center">
      <CylinderHistoryChart 
        title="Histórico DSNU-20-100-PPV" 
        tagAvancado="Avançado_1S2" 
        tagRecuado="Recuado_1S1"
        value={status} 
      />
    </div>
  );
};

export default Cylinder1Chart;
