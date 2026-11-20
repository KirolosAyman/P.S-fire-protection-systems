// بيحترم BASE_PATH (مهم لـ GitHub Pages project sites).
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function waLink(number: string, text = 'السلام عليكم، عايز أستفسر عن أنظمة الحماية من الحريق'): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
