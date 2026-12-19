export const instant = false;

import Link from "next/link";
import { getPokemonList } from "./lib/pokemon";

export default async function Home() {
  const pokemons = await getPokemonList(151);

  return (
    <main>
      <h1>Pokédex</h1>

      <section className="grid">
        {pokemons.map((pokemon) => (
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
    </main>
  );
}
