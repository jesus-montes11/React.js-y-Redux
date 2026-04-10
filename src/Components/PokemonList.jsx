import PokemonCard from "./PokemonCard";
import './PokemonList.css';
const PokemonList = ({ pokemons = [] }) => {
  console.log(pokemons);

  return (
    <div className="PokemonList">
      {pokemons.length === 0 ? (
        <p>No hay pokemones</p>
      ) : (
        pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.name} pokemon={pokemon} />
        ))
      )}
    </div>
  );
};

export default PokemonList;