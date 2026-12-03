const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

if (!API_URL) {
  console.error('Falta VITE_API_URL en el .env del front');
}

export { API_URL };

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new Error('No se pudo conectar con la API. Revisa tu conexión.');
  }

  const text = await response.text();
  let data = text;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // respuesta en texto plano
  }

  if (!response.ok) {
    const message = data?.message ?? `Error ${response.status}`;
    throw new Error(Array.isArray(message) ? message.join('. ') : message);
  }
  return data;
}

const json = (body) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export const api = {
  register: (user) => request('/auth/register', json(user)),
  login: (credentials) => request('/auth/login', json(credentials)),
  getUsers: () => request('/users'),
  getReports: () => request('/reports'),
  // FormData con el archivo en el campo "photo"; el navegador pone el Content-Type
  createReport: (formData) =>
    request('/reports', { method: 'POST', body: formData }),
};
