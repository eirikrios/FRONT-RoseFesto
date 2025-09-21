// src/utils/generatePDF.js
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePDF = async (containerRef, title = 'Relatorio', logoUrl = null) => {
  if (!containerRef?.current) return;

  const pdf = new jsPDF('portrait', 'pt', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20; // margem lateral
  let yOffset = 20;

  // Adiciona logo no topo (opcional)
  if (logoUrl) {
    const img = new Image();
    img.src = logoUrl;
    await new Promise((resolve) => {
      img.onload = () => {
        // largura do logo = largura da página - margens
        const logoWidth = pageWidth - 2 * margin;
        const logoHeight = (img.height / img.width) * logoWidth; // mantém proporção
        pdf.addImage(img, 'PNG', margin, yOffset, logoWidth, logoHeight);
        yOffset += logoHeight + 10; // espaço depois da logo
        resolve();
      };
    });
  }

  // Título do relatório
  pdf.setFontSize(18);
  pdf.text(title, pageWidth / 2, yOffset + 20, { align: 'center' });
  yOffset += 40;

  // Captura o container com gráficos
  const canvas = await html2canvas(containerRef.current, { scale: 2, useCORS: true });
  const imgData = canvas.toDataURL('image/png');

  const pdfWidth = pageWidth - 2 * margin;
  const scale = pdfWidth / canvas.width;
  const imgHeight = canvas.height * scale;

  pdf.addImage(imgData, 'PNG', margin, yOffset, pdfWidth, imgHeight);

  pdf.save(`${title}.pdf`);
};
