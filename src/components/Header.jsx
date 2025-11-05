import React from 'react';
import '../Style/Header.css'; 

export default function Header() {
  const formatFrenchDate = () => {
    return new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  return (
    <header className="header">
      <h1>My Weather App</h1>
      <h2 style={{ color: "red" }}>{formatFrenchDate()}</h2>
    </header>
  );
}





