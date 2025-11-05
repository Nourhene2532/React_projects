import React, { useState } from "react";
import WeatherCard from "../components/WeatherCard";
import "../Style/Weather.css";

export default function Weather() {
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = (city) => {
    // Tu pourras ici appeler ton API météo plus tard
    // Pour l’instant, on simule une réponse :
    const fakeData = {
      city,
      temperature: Math.floor(Math.random() * 30) + 10, // aléatoire
      icon: "https://cdn-icons-png.flaticon.com/512/1116/1116453.png",
    };
    setWeatherData(fakeData);
  };

  return (
    <div className="weather-container">
      <SearchBar onSearch={handleSearch} />
      {weatherData && (
        <WeatherCard
          city={weatherData.city}
          temperature={weatherData.temperature}
          icon={weatherData.icon}
        />
      )}
    </div>
  );
}


