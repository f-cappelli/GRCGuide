const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }
  return res.json();
}

export function fetchAllTerms() {
  return request('/glossary').then((data) => data.results);
}

export function searchGlossary(query) {
  const params = new URLSearchParams({ q: query });
  return request(`/glossary?${params.toString()}`).then((data) => data.results);
}

export function fetchTerm(term) {
  return request(`/glossary/${encodeURIComponent(term)}`);
}
