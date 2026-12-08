/** Date du jour au format AAAA-MM-JJ, dans le fuseau horaire du joueur. */
export function todayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // entier 32 bits
  }
  return Math.abs(hash);
}

/**
 * Choisit l'élément du jour. Le nom du jeu entre dans le calcul pour que
 * les trois quiz ne tombent pas tous sur le même index le même jour.
 */
export function pickDaily<T>(items: T[], game: string, day: string = todayKey()): T {
  return items[hashString(`${game}-${day}`) % items.length];
}
