import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  const [theme, setTheme] = useState("sakura"); 

  const toggleTheme = () => {
    setTheme((prev) => (prev === "sakura" ? "winter" : "sakura"));
  };

  return (
    <BrowserRouter>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home theme={theme} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;