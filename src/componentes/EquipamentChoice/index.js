import React, { useState, useRef } from 'react';
import CilindroDsnu1 from './CilindroDsnu1';
import CilindroDsnu2 from './CilindroDsnu2';
import HeaderChoice from './HeaderChoice';
import Cylinder1Display from '../Cylinder1Display';
import Cylinder2Display from '../Cylinder2Display';
import './EquipamentChoice.css';

const EquipamentChoice = () => {
  const [selectedCylinder, setSelectedCylinder] = useState(null);
  const cylinderSectionRef = useRef(null); // ref para o scroll

  const handleClickCylinder = (cylinder) => {
    setSelectedCylinder(cylinder);
    
    // delay pequeno para garantir que a renderização aconteceu
    setTimeout(() => {
      if (cylinderSectionRef.current) {
        cylinderSectionRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <section className="p-8">
      <HeaderChoice />

      <div className="flex justify-center gap-8 mt-8">
        <div className="fade-in delay-1 cursor-pointer" onClick={() => handleClickCylinder('cylinder1')}>
          <CilindroDsnu1 />
        </div>
        <div className="fade-in delay-2 cursor-pointer" onClick={() => handleClickCylinder('cylinder2')}>
          <CilindroDsnu2 />
        </div>
      </div>

      <div ref={cylinderSectionRef} style={{ marginTop: '2rem' }}>
        {selectedCylinder === 'cylinder1' && <Cylinder1Display />}
        {selectedCylinder === 'cylinder2' && <Cylinder2Display />}
      </div>
    </section>
  );
};

export default EquipamentChoice;
