"use client";

import { useEffect, useState } from "react";

interface PokemonItem {
  id: number;
  name: string;
  image: string;
}

interface PokeApiListResponse {
  results: {
    name: string;
    url: string;
  }[];
}

export default function PokedexSearch() {
  const [pokemons, setPokemons] = useState<PokemonItem[]>([]);
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchAllPokemons = (): Promise<PokemonItem[]> => {
      return new Promise(async (resolve, reject) => {
        try {
          const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");

          if (!res.ok) {
            reject(new Error("Impossible de charger la liste des Pokémon."));
            return;
          }

          const data: PokeApiListResponse = await res.json();

          const formattedList: PokemonItem[] = data.results.map((item) => {
            const parts = item.url.split("/").filter(Boolean);
            const id = Number(parts[parts.length - 1]);

            return {
              id,
              name: item.name,
              image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
            };
          });

          resolve(formattedList);
        } catch {
          reject(new Error("Erreur réseau lors de l'appel à la PokéAPI."));
        }
      });
    };

    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchAllPokemons();
        if (!cancelled) {
          setPokemons(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erreur inconnue.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredPokemons = pokemons.filter((pokemon) => {
    const query = search.trim().toLowerCase();
    return (
      pokemon.name.toLowerCase().includes(query) ||
      String(pokemon.id).includes(query)
    );
  });

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Pokédex</h1>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par nom ou numéro (ex: pika, 25)..."
          className="w-full max-w-md border rounded px-3 py-2"
        />
      </div>

      {loading && <p>Chargement des Pokémon...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <>
          <p className="text-sm text-gray-600">
            {filteredPokemons.length} Pokémon affiché(s)
          </p>

          {filteredPokemons.length === 0 ? (
            <p>Aucun Pokémon trouvé pour « {search} ».</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredPokemons.map((pokemon) => (
                <div
                  key={pokemon.id}
                  className="border rounded p-3 flex flex-col items-center text-center shadow-sm"
                >
                  <img
                    src={pokemon.image}
                    alt={pokemon.name}
                    className="w-24 h-24 object-contain"
                  />
                  <span className="text-xs text-gray-500">#{pokemon.id}</span>
                  <h2 className="font-semibold capitalize">{pokemon.name}</h2>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
