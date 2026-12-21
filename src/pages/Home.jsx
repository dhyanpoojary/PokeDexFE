import axios from 'axios';
import './Home.css';
import { useState } from 'react';

function Home({ theme = "sakura" }) {
  const [query, setQuery] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  let handleSearch = (e) => {
    e.preventDefault();
    let cleaned = query.trim().toLowerCase();
    if (!cleaned) {
      setError("Enter a Pokémon name or ID");
      return;
    }

    setLoading(true);
    setError("");
    setPokemon(null);

    axios.get(` https://pokedexbe-k6bm.onrender.com/pokemon/${cleaned}`)
      .then((res) => {
        setPokemon(res.data);
        setQuery("");
      })
      .catch(() => {
        setError("Pokémon not found! Try 'pikachu' or '25'.");
      })
      .finally(() => {
        setLoading(false);
      });
  };
  

  return (
    <div className={`home-page ${theme}`}>
      <div className="particles-background">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            className="particle"
            key={i}
            style={{
              "--left": `${(i * 37) % 100}%`,
              "--delay": `-${(i * 1.7) % 12}s`,
              "--duration": `${8 + (i % 6)}s`,
              "--size": `${theme === "sakura" ? 12 + (i % 5) * 3 : 6 + (i % 4) * 3}px`
            }}
          />
        ))}
      </div>

      <div className="home">
        <div className="container">
          <h1 className="home-h1">Pokédex</h1>

          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search by name or ID (e.g., pikachu)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="home-input"
            />
            <button type="submit" className="home-button" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {error && <p className="error-text">{error}</p>}

          {pokemon && (
            <div className="pokemon-card">
              <img
                src={pokemon.sprite}
                alt={pokemon.name}
                className="pokemon-img"
              />
              <h2 className="pokemon-name">
                #{pokemon.id} {pokemon.name}
              </h2>
              <div className="pokemon-types">
                {pokemon.types.map((t) => (
                  <span key={t} className="type-badge">{t}</span>
                ))}
              </div>
              <div className="pokemon-stats">
                <p><strong>Height:</strong> {pokemon.height / 10} m</p>
                <p><strong>Weight:</strong> {pokemon.weight / 10} kg</p>
                <p><strong>HP:</strong> {pokemon.hp}</p>
                <p><strong>Attack:</strong> {pokemon.attack}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;