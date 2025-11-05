import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Weather from "./Pages/Weather";
import Authetifier from "./Pages/Authentifie";
import "./App.css";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchCity, setSearchCity] = useState("");

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleSearch = (city) => {
    console.log("Ville recherchée :", city);
    setSearchCity(city);
  };

  return (
    <Router>
      <div className={`app ${isDarkMode ? "dark-mode" : "light-mode"}`}>
        <Header
          className={isDarkMode ? "dark-header" : "light-header"}
          onToggleTheme={toggleTheme}
        />
        <NavBar />
        <SearchBar onSearch={handleSearch} /> {/* ✅ fonctionne maintenant */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/weather" element={<Weather city={searchCity} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
