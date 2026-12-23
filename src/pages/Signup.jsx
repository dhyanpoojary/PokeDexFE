import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup({ theme = "default" }) {
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");

  let nav = useNavigate();

  let handleSubmit = (event) => {
    event.preventDefault();
    if (username === "" || password === "" || confirmPassword === "") {
      alert("Cannot be empty");
      return;
    }
    if (password !== confirmPassword) {
      alert("Should be equal");
      return;
    }
    let obj = { username, password };
    axios
      .post("https://pokedexbe-k6bm.onrender.com/register", obj)
      .then((res) => {
        alert(res.data);
        nav("/login");
      })
      .catch((err) => alert(err.response?.data || err.message))
      .finally(() => {
        setUsername("");
        setPassword("");
        setConfirmPassword("");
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
          <h2 className="home-h1">Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <div >
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="home-input"
              />
            </div>

            <div>
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="home-input"
              />
            </div>

            <div>
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="home-input"
              />
            </div>
            <br />

            <button type="submit" className="home-button">
              Sign Up
            </button>

            <button
              type="button"
              onClick={() => nav("/login")}
              style={{ marginTop: "10px", backgroundColor: "#6c757d" }}
              className="home-button"
            >
              Go to Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;