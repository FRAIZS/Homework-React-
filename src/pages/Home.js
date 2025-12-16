// src/pages/Home.js
import React from 'react';

export default function Home() {
  return (
    <div className="page">
      <h1>Добро пожаловать!</h1>
      <p>Это многостраничный сайт на React.</p>
      <p>Выберите раздел в меню:</p>
      <ul>
        <li>🌤️ Погода — данные с OpenWeatherMap</li>
        <li>💱 Курсы валют — данные с ExchangeRate-API</li>
      </ul>
    </div>
  );
}