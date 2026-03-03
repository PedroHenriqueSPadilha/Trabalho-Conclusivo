export async function api<T>(path: string, options: RequestInit = {}) {
  const res = await fetch(`http://localhost:5000${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as T;
}