const BASE_URL = 'https://mustafa-badran.com';

export async function recordVisit() {
  try {
    const res = await fetch(`${BASE_URL}/visit`, {
      method: 'POST',
    });
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('Failed to record visit:', err);
  }
}

export async function submitRequest({ full_name, email, subject, message }) {
  const res = await fetch(`${BASE_URL}/nova_request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ full_name, email, subject, message }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data;
}
