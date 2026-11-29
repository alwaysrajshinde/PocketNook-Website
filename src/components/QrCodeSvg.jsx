import React, { useMemo } from 'react';
import QRCode from 'qrcode';

export default function QrCodeSvg({ value, size = 140, label = 'QR code' }) {
  const matrix = useMemo(() => {
    if (!value) return null;
    const qr = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const cells = [];
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.modules.get(r, c)) {
          cells.push({ r, c });
        }
      }
    }
    return { count, cells };
  }, [value]);

  if (!matrix) return null;
  const viewBoxSize = matrix.count + 4;

  return (
    <svg
      role="img"
      aria-label={label}
      data-testid="apk-qr-svg"
      width={size}
      height={size}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      className="rounded-lg bg-white p-1.5 border border-zinc-200 dark:border-white/15 shrink-0"
    >
      <rect width={viewBoxSize} height={viewBoxSize} fill="#ffffff" />
      {matrix.cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c + 2}
          y={r + 2}
          width={1}
          height={1}
          fill="#09090b"
        />
      ))}
    </svg>
  );
}
