import "./Navbar.css";

import { useNavigate } from "react-router-dom";

function Navbar({ theme, toggleTheme }) {
  const nav = useNavigate();
  const isWinter = theme === "winter";

  return (
    <div className={isWinter ? "navbar winter-navbar" : "navbar"}>
      <h1 style={{ color: isWinter ? "#e0f7fa" : "#9c276c" }} >Pokémon
  <img
    src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
    alt="Pokeball"
    className="title-icon"
  />
      </h1>
      <a href="/" className="nav-link">
        Pokedex
      </a>
      <a href="/signup" className="nav-link">
        PokeChat
      </a>

      <div className="nav-right">
        <button onClick={toggleTheme} className="theme-toggle">
          {isWinter ? "🌸" : "❄️ "}
        </button>
      </div>
    </div>
  );
}

export default Navbar;