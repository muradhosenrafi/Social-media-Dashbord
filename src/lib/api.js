const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5001').replace(/\/$/, '')

export async function api(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
  } catch {
    throw new Error(`Could not connect to the DateNexa backend at ${API_URL}. Start the backend and check its .env settings.`)
  }
  const data = await response.json().catch(() => ({}))
  if (!response.ok || data.success === false) throw new Error(data.message || 'Request failed. Please try again.')
  return data
}

export function apiMessage(error) { return error?.message || 'Something went wrong. Please try again.' }
