async function request(path, options = {}) {
  const response = await fetch(`/api/auth/${path}/`, {
    ...options,
    credentials: 'same-origin',
  })
  const data = await response.json().catch(() => null)

  if (!response.ok || !data) {
    throw new Error(data?.error || `Account request failed (${response.status}).`)
  }

  return data
}

export function getSession(signal) {
  return request('session', { signal })
}

export async function postAuth(path, fields = {}) {
  const { csrfToken } = await getSession()

  return request(path, {
    method: 'POST',
    headers: { 'X-CSRFToken': csrfToken },
    body: new URLSearchParams(fields),
  })
}