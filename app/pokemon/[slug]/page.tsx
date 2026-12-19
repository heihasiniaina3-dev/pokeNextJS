import Link from "next/link";
import { notFound } from "next/navigation";
import { getPokemon } from "../../lib/pokemon";

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pokemon = await getPokemon(slug);

  if (!pokemon) return notFound();

  return (
    <div>
      <Link href="/">← Retour</Link>
      <h1>{pokemon.name}</h1>
      <img src={pokemon.image} alt={pokemon.name} width={300} />
      <p>Poids : {pokemon.weight / 10} kg</p>
      <p>Taille : {pokemon.height / 10} m</p>
    </div>
  );
}
