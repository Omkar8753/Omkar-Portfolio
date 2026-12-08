// Resolves a path inside /public so it works on any deploy base (e.g. GitHub Pages sub-folder).
export const asset = (path = '') => {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
};
