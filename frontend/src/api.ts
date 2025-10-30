const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export async function fetchTasks(params: Record<string,string|boolean|undefined> = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k,v]) => { if (v !== undefined && v !== '') qs.set(k, String(v)); });
  const res = await fetch(`${BASE}/tasks?${qs.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
}

export async function createTask(payload: any) {
  const res = await fetch(`${BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function patchTask(id: number, payload: any) {
  const res = await fetch(`${BASE}/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchInsights() {
  const res = await fetch(`${BASE}/insights`);
  if (!res.ok) throw new Error('Failed to fetch insights');
  return res.json();
}
