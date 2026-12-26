/** Initials avatar as an inline SVG data URI, so demo riders don't use real people's photos. */
export const initialsAvatar = (name: string, color = '#4B70F5'): string => {
  const initials = name
    .replace(/\(.*?\)|".*?"/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '')
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="48" fill="${color}"/><text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="700" font-size="36" fill="#fff">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
