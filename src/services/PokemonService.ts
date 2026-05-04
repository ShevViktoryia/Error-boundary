import type {
  IPokemonListResponse,
  IPokemonCard,
  IPokemonDetailsResponse,
} from "../types/IPokemon";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

const fetchPokemonDetails = async (
  url: string
): Promise<IPokemonCard> => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to fetch pokemon details");
  }

  const data: IPokemonDetailsResponse = await res.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other["official-artwork"].front_default,
    types: data.types.map((t) => t.type.name),
  };
};

export const PokemonService = async (
  search: string,
  offset: number
): Promise<IPokemonCard[]> => {
  const res = await fetch(
    `${BASE_URL}?limit=10&offset=${offset}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch pokemon list");
  }

  const data: IPokemonListResponse = await res.json();

  let filtered = data.results;

  if (search) {
    const term = search.toLowerCase();

    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(term)
    );
  }

  const detailed = await Promise.all(
    filtered.map((p) => fetchPokemonDetails(p.url))
  );

  return detailed;
};