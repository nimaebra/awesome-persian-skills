export function catalogUrl(path: string, state: URLSearchParams, skill?: string) {
  const params = new URLSearchParams(state);
  if (skill) params.set('skill', skill);
  const query = params.toString().replaceAll('%2F', '/');
  return path + (query ? '?' + query : '');
}
