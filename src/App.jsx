import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {
  let [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "sakura";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  let toggleTheme = () => {
    setTheme((prev) => (prev === "sakura" ? "winter" : "sakura"));
  };

  return (
    <BrowserRouter>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home theme={theme} setTheme={setTheme} />} />
        <Route path="/signup" element={<Signup theme={theme} setTheme={setTheme} />} />
        <Route path="/login" element={<Login theme={theme} setTheme={setTheme} />} />
        <Route path="/profile" element={<Profile theme={theme} setTheme={setTheme} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;