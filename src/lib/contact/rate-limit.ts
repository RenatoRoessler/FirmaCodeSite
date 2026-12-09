import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Melhor esforço: cada instância do servidor tem o seu próprio mapa.
const submissions = new Map<string, number[]>();

export function canSubmit(ip: string, now = Date.now()): boolean {
  const windowStart = now - WINDOW_MS;
  const recent = (submissions.get(ip) ?? []).filter((time) => time > windowStart);

  if (recent.length >= MAX_PER_WINDOW) {
    submissions.set(ip, recent);
    return false;
  }

  submissions.set(ip, [...recent, now]);

  for (const [key, times] of submissions) {
    if (times.every((time) => time <= windowStart)) submissions.delete(key);
  }
  return true;
}
