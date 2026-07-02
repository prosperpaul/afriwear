// Generates a branded AfriWear placeholder image as an inline SVG data URI.
// Used as an <img> onError fallback so a missing/slow photo never shows a
// broken-image icon on the live site — it degrades to a warm, woven-pattern
// tile that looks intentional. (Real vendor photos replace the files in
// public/products/.)

export function placeholderImage(name: string): string {
  const label = name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5C3A21"/>
          <stop offset="1" stop-color="#3B2417"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bg)"/>
      <g stroke="#E8A33D" stroke-width="3" opacity="0.35" fill="none">
        <path d="M0 120 L400 120 M0 380 L400 380"/>
        <path d="M60 90 L100 120 L60 150 L20 120 Z M340 90 L380 120 L340 150 L300 120 Z"/>
        <path d="M60 350 L100 380 L60 410 L20 380 Z M340 350 L380 380 L340 410 L300 380 Z"/>
      </g>
      <g fill="#C1440E" opacity="0.9">
        <path d="M200 175 L230 250 L200 240 L170 250 Z"/>
      </g>
      <text x="200" y="300" fill="#F7EAD3" font-family="Georgia, serif"
            font-size="30" font-weight="bold" text-anchor="middle">AfriWear</text>
      <text x="200" y="335" fill="#E8A33D" font-family="Arial, sans-serif"
            font-size="18" text-anchor="middle">${label}</text>
      <text x="200" y="365" fill="#F7EAD3" font-family="Arial, sans-serif"
            font-size="12" opacity="0.7" text-anchor="middle">photo coming soon</text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Attach to an <img> via onError. Clears itself first so a failing fallback
// can't loop.
export function handleImageError(
  e: React.SyntheticEvent<HTMLImageElement>,
  name: string,
): void {
  e.currentTarget.onerror = null;
  e.currentTarget.src = placeholderImage(name);
}
