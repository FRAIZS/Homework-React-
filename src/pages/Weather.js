// src/pages/Weather.js
import React, { useState, useEffect } from 'react';

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('Moscow'); // Город по умолчанию
  const [inputValue, setInputValue] = useState('Moscow');

  const API_KEY = '6d4a540d2988d6664d41a31d9bc322cd'; 

  const fetchWeather = (cityName) => {
    setLoading(true);
    setError(null);
    setWeather(null);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=ru`;

    fetch(url)
      .then(res => {
        if (!res.ok) {
          if (res.status === 404) throw new Error('Город не найден');
          else throw new Error('Ошибка сети');
        }
        return res.json();
      })
      .then(data => {
        setWeather(data);
        setCity(cityName);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

  // Загружаем погоду при первом рендере
  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      fetchWeather(inputValue.trim());
      // Не меняем input, если хочешь — можно очистить: setInputValue('');
    }
  };

  return (
    <div className="page">
      <h1>Погода</h1>

      {/* Форма поиска */}
      <form onSubmit={handleSubmit} className="weather-search">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введите город (например, London, Tokyo, Москва)"
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Найти
        </button>
      </form>

      {/* Отображение результата */}
      {loading && <p>Загрузка погоды...</p>}
      {error && <p className="error">❌ {error}</p>}
      {weather && (
        <div className="weather-card">
          <h2>Погода в {weather.name}, {weather.sys.country}</h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="Погода"
          />
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="description">{weather.weather[0].description}</p>
          <p>Ощущается как: {Math.round(weather.main.feels_like)}°C</p>
          <p>Влажность: {weather.main.humidity}%</p>
          <p>Давление: {weather.main.pressure} гПа</p>
        </div>
      )}
    </div>
  );
}