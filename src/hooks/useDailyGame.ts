import { useEffect, useState } from "react";
import { todayKey } from "../utils/daily";

interface SavedGame {
  day: string;
  guesses: string[];
}

/**
 * Garde les essais du jour dans le localStorage : si on recharge la page,
 * on retrouve sa partie. Le lendemain, la partie repart de zéro.
 */
export function useDailyGame(game: string, answer: string) {
  const day = todayKey();
  const storageKey = `disneydle-${game}`;

  const [guesses, setGuesses] = useState<string[]>(() => {
    try {
      const saved: SavedGame = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      return saved && saved.day === day ? saved.guesses : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ day, guesses }));
  }, [storageKey, day, guesses]);

  const won = guesses.includes(answer);

  function addGuess(guess: string) {
    if (won || guesses.includes(guess)) return;
    setGuesses((prev) => [...prev, guess]);
  }

  return { guesses, won, addGuess };
}
