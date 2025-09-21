import React from 'react';
import { generatePDF } from '../../utils/generatePDF'; // ajuste o caminho se necessário
import './CylinderReportButton.css';

const CylinderReport = ({ chartsRef, cylinderTitle, cylinderStatus }) => {
  const handleDownloadPDF = async () => {
    await generatePDF(chartsRef, `${cylinderTitle}_relatorio`, '/imagens/roseHead.png');
  };

  return (
    <div className="text-right mt-4">
      <button onClick={handleDownloadPDF} className="pdf-button">
        Baixar PDF do Relatório
      </button>
    </div>
  );
};

export default CylinderReport;
