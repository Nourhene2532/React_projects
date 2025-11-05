import React, { useState } from "react";
import "../Style/Weather.css";
import WeatherCard from "../components/WeatherCard";

// 🔹 Données de test (tu pourras plus tard les remplacer par des vraies données API)
const weatherData = [
  { city: "Tunis", temperature: 18, icon: "/assets/some_clouds.png" },
  { city: "Bizerte", temperature: 22, icon: "/assets/some_sun.png" },
  { city: "Sousse", temperature: 25, icon: "/assets/some_rain.png" },
  { city: "Gafsa", temperature: 16, icon: "/assets/some_sun.png" },
];

export default function Weather() {
  const [filteredData, setFilteredData] = useState(weatherData);

  // 🔹 Recherche d'une ville
  const handleSearch = (city) => {
    const result = weatherData.filter((item) =>
      item.city.toLowerCase().includes(city.toLowerCase())
    );
    setFilteredData(result);
  };

  return (
    <div className="weather-container">
      <h2>🌤️ Météo des villes</h2>

      {/* ✅ Barre de recherche */}
      <SearchBar onSearch={handleSearch} />

      <div className="weather-list">
        {filteredData.map((item, index) => (
          <WeatherCard
            key={index}
            city={item.city}
            temperature={item.temperature}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}

// ✅ Fonction SearchBar définie EN DEHORS du composant principal
function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      onSearch(searchTerm);
      setSearchTerm("");
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Rechercher une ville..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button type="submit">Rechercher</button>
    </form>
  );
}
