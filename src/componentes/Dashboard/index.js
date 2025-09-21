import React, { useState, useEffect } from 'react';
import Cylinder1Display from '../Cylinder1Display';
import Cylinder2Display from '../Cylinder2Display';

const Dashboard = () => {
  const [selectedCylinder, setSelectedCylinder] = useState(null);

  useEffect(() => {
    const choice = localStorage.getItem('selectedCylinder');
    setSelectedCylinder(choice);
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen p-8 font-sans">
      <div className="container mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-10">
          Monitoramento em Tempo Real
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {selectedCylinder === 'cylinder1' && <Cylinder1Display />}
          {selectedCylinder === 'cylinder2' && <Cylinder2Display />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
