import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ theme = "default", setTheme }) {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");

  let nav = useNavigate();

  let handleSubmit = (event) => {
    event.preventDefault();
    let obj = { username, password };
  axios
  .post("https://pokedexbe-k6bm.onrender.com/login", { username, password }, { withCredentials: true })
  .then(() => {
    nav("/profile");
  })
  .catch((err) => {
    console.log(err.response?.data || "Login failed");
  })
      .finally(() => {
        setUsername("");
        setPassword("");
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
              "--size": `${theme === "sakura" ? 12 + (i % 5) * 3 : 6 + (i % 4) * 3}px`,
            }}
          />
        ))}
      </div>

      <div className="home">
        <div className="container">
          <h2 className="home-h1">Login</h2>
          <form onSubmit={handleSubmit}>
            <div >
              <label>Username</label>
              <input
                type="text"
                value={username}
                className="home-input"
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div >
              <label>Password</label>
              <input
                type="password"
                value={password}
                className="home-input"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <br/>  
            <button type="submit" className="home-button" style={{ backgroundColor: "#007bff" }}>
              Login
            </button>
           
            <button
              type="button"
              onClick={() => nav("/signup")}
              style={{ marginTop: "10px", backgroundColor: "#28a745" }}
              className="home-button"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;