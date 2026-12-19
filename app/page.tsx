export const instant = false;

import Link from "next/link";
import { getPokemonList } from "./lib/pokemon";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const pokemons = await getPokemonList(151);

  const filteredPokemons = query
    ? pokemons.filter(
        (pokemon) =>
          pokemon.name.toLowerCase().includes(query) ||
          String(pokemon.id).includes(query)
      )
    : pokemons;

  return (
    <main>
      <h1>Pokédex</h1>

      <form method="GET" action="/" style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Rechercher par nom ou numéro (ex: pikachu, 25)..."
        />
        <button type="submit">Rechercher</button>
        {query && <Link href="/">Réinitialiser</Link>}
      </form>

      {filteredPokemons.length === 0 ? (
        <p>Aucun Pokémon trouvé pour « {q} ».</p>
      ) : (
        <section className="grid">
          {filteredPokemons.map((pokemon) => (
            <Link
              key={pokemon.id}
              href={`/pokemon/${pokemon.name}`}
              className="card"
            >
              <span>#{String(pokemon.id).padStart(3, "0")}</span>
              <img src={pokemon.image} alt={pokemon.name} />
              <h2>{pokemon.name}</h2>
              <p>Weight: {pokemon.weight / 10} kg</p>
              <p>Height: {pokemon.height / 10} m</p>
            </Link>
          ))}
        </section>
      )}
    </main>
  );
}
