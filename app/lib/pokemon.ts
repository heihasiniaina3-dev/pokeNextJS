export interface Pokemon {
  id: number;
  name: string;
  image: string;
  weight: number;
  height: number;
}

interface PokeApiListResponse {
  results: {
    name: string;
    url: string;
  }[];
}

interface PokeApiDetailResponse {
  id: number;
  name: string;
  weight: number;
  height: number;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
}

export async function getPokemon(nameOrId: string): Promise<Pokemon | null> {
  try {
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nameOrId.toLowerCase())}`
    );

    if (!res.ok) return null;

    const data: PokeApiDetailResponse = await res.json();

    return {
      id: data.id,
      name: data.name,
      image:
        data.sprites.other?.["official-artwork"]?.front_default ??
        data.sprites.front_default ??
        "",
      weight: data.weight,
      height: data.height,
    };
  } catch {
    return null;
  }
}

export async function getPokemonList(limit = 151): Promise<Pokemon[]> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);

  if (!res.ok) {
    throw new Error("Impossible de charger la liste des Pokémon.");
  }

  const data: PokeApiListResponse = await res.json();

  const details = await Promise.all(
    data.results.map((item) => getPokemon(item.name))
  );

  return details.filter((p): p is Pokemon => p !== null);
}
