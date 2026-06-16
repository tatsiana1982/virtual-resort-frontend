const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787';

export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 5000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options?.headers || {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error((err as { error?: string }).error || 'Request failed');
  }
  return res.json() as Promise<T>;
}

export async function submitCheckout(body: {
  sessionId: string;
  guestName: string;
  roomId?: string;
  roomName?: string;
  stayDuration: number;
  checkInDate: string;
  purchasedItems: unknown[];
  generatedImages: unknown[];
}) {
  const res = await fetchWithTimeout(`${API_URL}/api/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error((err as { error?: string }).error || 'Request failed');
  }
  return res.json();
}

export async function generateImage(
  photo: File,
  scene: string,
  format: 'jpg' | 'png' = 'jpg',
  sessionId?: string
) {
  const form = new FormData();
  form.append('photo', photo);
  form.append('scene', scene);
  form.append('format', format);
  if (sessionId) form.append('sessionId', sessionId);
  return apiFetch<{ url: string; downloadUrl: string; format: string; id: string }>(
    '/api/generate-image',
    { method: 'POST', body: form }
  );
}

export async function generateResortTshirtPhoto(photo: File, sessionId?: string) {
  const form = new FormData();
  form.append('photo', photo);
  if (sessionId) form.append('sessionId', sessionId);
  return apiFetch<{ url: string; downloadUrl: string; format: string; id: string }>(
    '/api/generate-vip-tshirt',
    { method: 'POST', body: form }
  );
}

export async function generateVipTransferPhoto(
  photo: File,
  transfer: 'luxury-car' | 'speedboat',
  sessionId?: string
) {
  const form = new FormData();
  form.append('photo', photo);
  form.append('transfer', transfer);
  if (sessionId) form.append('sessionId', sessionId);
  return apiFetch<{ url: string; downloadUrl: string; format: string; id: string; transfer: string }>(
    '/api/generate-vip-transfer',
    { method: 'POST', body: form }
  );
}

export async function butlerChat(body: {
  message: string;
  screen: string;
  locale: string;
  guestName: string;
  butlerGender: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
}) {
  return apiFetch<{ reply: string }>('/api/butler/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export async function createPayOrder(itemId: string, sessionId: string) {
  return apiFetch<{ orderId: string }>('/api/pay', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ itemId, sessionId }),
  });
}

export async function sendLetter(body: {
  guestName: string;
  stayDuration: number;
  roomName?: string;
  userPhoto?: string;
  sessionId: string;
}) {
  return apiFetch<{ letterHtml: string }>('/api/send-letter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}
