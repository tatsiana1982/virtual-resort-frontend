export interface LetterPdfOptions {
  guestName: string;
  stayDuration: number;
  roomName?: string;
  userPhoto?: string | null;
  date: string;
  dear: string;
  body1: string;
  body2: string;
  closing: string;
  signature: string;
}

const GOLD = { r: 201, g: 168, b: 76 };
const CREAM = { r: 245, g: 240, b: 232 };
const NAVY = { r: 6, g: 15, b: 30 };

function detectImageFormat(dataUrl: string): 'JPEG' | 'PNG' {
  return dataUrl.startsWith('data:image/png') ? 'PNG' : 'JPEG';
}

function loadImageDimensions(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error('Failed to load guest photo'));
    img.src = dataUrl;
  });
}

function drawPearlSeal(doc: import('jspdf').jsPDF, cx: number, cy: number) {
  doc.setDrawColor(GOLD.r, GOLD.g, GOLD.b);
  doc.setLineWidth(0.4);
  doc.circle(cx, cy, 8, 'S');
  doc.setLineWidth(0.35);
  doc.circle(cx, cy, 5, 'S');
  doc.setLineWidth(0.3);
  doc.circle(cx, cy, 2.5, 'S');
  doc.setFillColor(GOLD.r, GOLD.g, GOLD.b);
  doc.circle(cx, cy, 1.2, 'F');
}

export async function downloadLetterPdf(options: LetterPdfOptions): Promise<void> {
  const { jsPDF } = await import('jspdf');

  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 22;
  const contentW = pageW - margin * 2;

  doc.setFillColor(NAVY.r, NAVY.g, NAVY.b);
  doc.rect(0, 0, pageW, pageH, 'F');

  let y = 28;

  drawPearlSeal(doc, pageW / 2, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(CREAM.r, CREAM.g, CREAM.b);
  doc.text(options.date.toUpperCase(), margin, y);
  y += 14;

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(GOLD.r, GOLD.g, GOLD.b);
  doc.text(`${options.dear} ${options.guestName},`, margin, y);
  y += 12;

  if (options.userPhoto?.startsWith('data:image/')) {
    try {
      const { width, height } = await loadImageDimensions(options.userPhoto);
      const maxW = 70;
      const maxH = 85;
      const ratio = Math.min(maxW / width, maxH / height);
      const imgW = width * ratio;
      const imgH = height * ratio;
      const imgX = (pageW - imgW) / 2;
      const pad = 2;

      doc.setDrawColor(GOLD.r, GOLD.g, GOLD.b);
      doc.setLineWidth(0.6);
      doc.roundedRect(imgX - pad, y - pad, imgW + pad * 2, imgH + pad * 2, 3, 3, 'S');

      doc.addImage(
        options.userPhoto,
        detectImageFormat(options.userPhoto),
        imgX,
        y,
        imgW,
        imgH,
        undefined,
        'FAST'
      );
      y += imgH + 14;
    } catch {
      // skip photo if load fails
    }
  }

  doc.setFont('times', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(CREAM.r, CREAM.g, CREAM.b);

  const body1Lines = doc.splitTextToSize(options.body1, contentW);
  doc.text(body1Lines, margin, y);
  y += body1Lines.length * 6.5 + 6;

  const body2Lines = doc.splitTextToSize(options.body2, contentW);
  doc.text(body2Lines, margin, y);
  y += body2Lines.length * 6.5 + 12;

  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.setTextColor(GOLD.r, GOLD.g, GOLD.b);
  doc.text(options.closing, margin, y);
  y += 8;

  doc.setFont('times', 'bolditalic');
  doc.setFontSize(12);
  doc.text(options.signature, margin, y);

  doc.save('azure-pearl-letter.pdf');
}
