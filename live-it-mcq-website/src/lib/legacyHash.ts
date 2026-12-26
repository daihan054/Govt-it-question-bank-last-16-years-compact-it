const ALL_QUESTIONS = /^\/topic\/[^/]+\/$/;
const WRITTEN_ALL = /^\/(w|wread)\/([^/]+)\/(\/.*)?$/;
const OFF_SITE = /^[/\\]{2}|[\\\u0000-\u001f]/;

function decoded(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

const onSite = (path: string) => !OFF_SITE.test(path) && !OFF_SITE.test(decoded(path));

export function pathFromLegacyHash(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const raw = hash.slice(1);
  if (!onSite(raw)) return '/';
  if (ALL_QUESTIONS.test(raw)) return raw + 'all';
  const written = WRITTEN_ALL.exec(raw);
  if (written) return `/${written[1]}/${written[2]}/*${(written[3] ?? '').replace(/\/+$/, '')}`;
  const path = raw.replace(/\/+$/, '');
  return path === '' ? '/' : path;
}
