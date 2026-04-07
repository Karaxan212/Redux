export async function fetchWithDelay(url, delay = 1000) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Fetch error ${res.status}`);
  }
  const data = await res.json();
  await new Promise((r) => setTimeout(r, delay));
  return data;
}
