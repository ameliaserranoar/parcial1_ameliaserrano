import type { HarryPotterCharacter } from "@/types/harry-potter";

export const HARRY_POTTER_API_URL = "https://hp-api.onrender.com/api/characters";

export async function getCharacters(): Promise<HarryPotterCharacter[]> {
  const data = await fetch(HARRY_POTTER_API_URL, {
    next: { revalidate: 3600 },
  });

  if (!data.ok) {
    throw new Error(`Error al consultar personajes: ${data.status}`);
  }

  return (await data.json()) as HarryPotterCharacter[];
}

export async function getCharacterById(
  id: string
): Promise<HarryPotterCharacter | null> {
  const characters = await getCharacters();
  return characters.find((character) => character.id === id) ?? null;
}
