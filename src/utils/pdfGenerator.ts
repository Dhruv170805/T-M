import { toCanvas } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { showToast } from './calendar';

/**
 * Generates a single-scroll continuous PDF (`Tejas_Mouli_Single_Scroll_Invitation.pdf`)
 * matching the live royal parchment scroll design at 690pt width.
 */
export async function generateSingleScrollPdf(
  prepareScroll: () => void
): Promise<void> {
  const scrollShell = document.getElementById('royal-scroll-shell');
  if (!scrollShell) {
    window.print();
    return;
  }

  showToast('Generating your Royal Scroll PDF...');
  prepareScroll();

  // Wait for fonts, layout expansion, and lazy images to settle
  await document.fonts.ready;
  await new Promise<void>((resolve) => window.setTimeout(resolve, 420));

  try {
    const canvas = await toCanvas(scrollShell, {
      pixelRatio: 2,
      backgroundColor: '#f7efe0',
      cacheBust: true,
      skipAutoScale: true,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.94);
    const pdfWidthPt = 690;
    const pdfHeightPt = Math.round((canvas.height / canvas.width) * pdfWidthPt);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: [pdfWidthPt, pdfHeightPt],
      compress: true,
    });

    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidthPt, pdfHeightPt, undefined, 'FAST');
    pdf.save('Tejas_Mouli_Single_Scroll_Invitation.pdf');
    showToast('Royal Scroll PDF downloaded!');
  } catch {
    // Graceful fallback to browser print-to-PDF if canvas capture is blocked
    window.print();
  }
}
