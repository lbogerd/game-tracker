import AsyncStorage from "@react-native-async-storage/async-storage";
import { type Game } from "./types";

const KEY = "games";

export async function getGames(): Promise<Game[]> {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveGames(games: Game[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(games));
}

export async function addGame(game: Game) {
  const games = await getGames();
  const next = [game, ...games];
  await saveGames(next);
  return next;
}

export async function updateGame(updated: Game) {
  const games = await getGames();
  const next = games.map((g) => (g.id === updated.id ? updated : g));
  await saveGames(next);
  return next;
}

export async function deleteGame(id: string) {
  const games = await getGames();
  const next = games.filter((g) => g.id !== id);
  await saveGames(next);
  return next;
}
