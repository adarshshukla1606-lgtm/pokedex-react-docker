import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=20"
        );

        const data = await response.json();
        setPokemonList(data.results);
      } catch (err) {
        setError("Failed to fetch pokemon list");
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  const fetchPokemonDetails = async (name) => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );

      const data = await response.json();
      setSelectedPokemon(data);
    } catch (err) {
      setError("Failed to fetch pokemon details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Pokedex</h1>

      <div className="container">
        <div className="pokemon-list">
          <h2>Pokemon List</h2>

          {loading && <p>Loading...</p>}
          {error && <p>{error}</p>}

          <ul>
            {pokemonList.map((pokemon) => (
              <li
                key={pokemon.name}
                onClick={() => fetchPokemonDetails(pokemon.name)}
                style={{ cursor: "pointer" }}
              >
                {pokemon.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="pokemon-details">
          <h2>Pokemon Details</h2>

          {selectedPokemon && (
            <div>
              <h3>
                {selectedPokemon.name} (#{selectedPokemon.id})
              </h3>

              <img
                src={selectedPokemon.sprites.front_default}
                alt={selectedPokemon.name}
              />

              <h4>Types</h4>
              <ul>
                {selectedPokemon.types.map((item) => (
                  <li key={item.type.name}>
                    {item.type.name}
                  </li>
                ))}
              </ul>

              <h4>Abilities</h4>
              <ul>
                {selectedPokemon.abilities.map((item) => (
                  <li key={item.ability.name}>
                    {item.ability.name}
                  </li>
                ))}
              </ul>

              <h4>Base Stats</h4>
              <ul>
                {selectedPokemon.stats.map((item) => (
                  <li key={item.stat.name}>
                    {item.stat.name}: {item.base_stat}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
