// Generates a branded AfriWear placeholder image as an inline SVG data URI.
// Used as an <img> onError fallback so a broken/slow photo URL never shows a
// broken-image icon on the live site — it degrades to a clean labelled tile.
// (These are only placeholders; real vendor photos replace the URLs in data/.)

export function placeholderImage(name: string): string {
  const label = name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f59e0b"/>
          <stop offset="1" stop-color="#c2410c"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#g)"/>
      <text x="200" y="235" fill="#ffffff" font-family="Arial, sans-serif"
            font-size="30" font-weight="bold" text-anchor="middle">AfriWear</text>
      <text x="200" y="275" fill="#ffedd5" font-family="Arial, sans-serif"
            font-size="18" text-anchor="middle">${label}</text>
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
