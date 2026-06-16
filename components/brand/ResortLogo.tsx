export function ResortLogo({ width = 200 }: { width?: number }) {
  const h = (width / 200) * 55;
  return (
    <svg width={width} height={h} viewBox="0 0 220 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="30" rx="22" ry="14" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.7" />
      <ellipse cx="30" cy="30" rx="14" ry="8" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.9" />
      <circle cx="30" cy="30" r="4" fill="#C9A84C" />
      <path d="M18 30 Q30 20 42 30" stroke="#C9A84C" strokeWidth="1.2" fill="none" />
      <text x="62" y="22" fontFamily="Playfair Display, serif" fontSize="16" fontWeight="600" fill="#C9A84C" letterSpacing="3">AZURE PEARL</text>
      <text x="62" y="40" fontFamily="DM Sans, sans-serif" fontSize="9" fontWeight="400" fill="#F5F0E8" letterSpacing="5" opacity="0.8">RESORT &amp; SPA</text>
      <line x1="62" y1="46" x2="210" y2="46" stroke="#C9A84C" strokeWidth="0.5" opacity="0.5" />
    </svg>
  );
}
