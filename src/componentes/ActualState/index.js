import React, { useState, useEffect } from 'react';

const ActualState = () => {
  const [cylinder1Status, setCylinder1Status] = useState("EM CURSO");
  const [cylinder2Status, setCylinder2Status] = useState("EM CURSO");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/cylinder/status");
        const data = await response.json();
        setCylinder1Status(data.statusCilindro1);
        setCylinder2Status(data.statusCilindro2);
      } catch (error) {
        console.error("Erro ao buscar o status dos atuadores:", error);
      }
    };

    const interval = setInterval(fetchStatus, 3000);
    fetchStatus();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen p-8 font-sans">
      <div className="container mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-10">
          Simulação em Tempo Real
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-xl text-center">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">Atuador Redondo DSNU</h2>
            <p className="text-4xl font-extrabold" style={{ color: cylinder1Status === 'AVANÇADO' ? '#10B981' : cylinder1Status === 'RECUADO' ? '#EF4444' : '#6B7280' }}>
              {cylinder1Status}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-xl text-center">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">Atuador Normalizado DSBC</h2>
            <p className="text-4xl font-extrabold" style={{ color: cylinder2Status === 'AVANÇADO' ? '#10B981' : cylinder2Status === 'RECUADO' ? '#EF4444' : '#6B7280' }}>
              {cylinder2Status}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ActualState; 