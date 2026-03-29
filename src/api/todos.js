const BASE = '/api/todos'

const handleResponse = async (res) => {
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `Request failed: ${res.status}`)
  }
  return res.json()
}

export const fetchTodos = () =>
  fetch(BASE).then(handleResponse)

export const createTodo = (todo) =>
  fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  }).then(handleResponse)

export const updateTodo = (id, updates) =>
  fetch(`${BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  }).then(handleResponse)

export const deleteTodo = (id) =>
  fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(handleResponse)

export const clearCompleted = () =>
  fetch(`${BASE}/completed`, { method: 'DELETE' }).then(handleResponse)
