// src/pages/Exchange.js
import React, { useState, useEffect } from 'react';

export default function Exchange() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then(res => {
        if (!res.ok) throw new Error('Не удалось загрузить курсы');
        return res.json();
      })
      .then(data => {
        setRates(data.rates);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Загрузка курсов...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div className="page">
      <h1>Курсы валют (относительно USD)</h1>
      <div className="currency-list">
        <p>🇷🇺 RUB: {rates.RUB.toFixed(2)} ₽</p>
        <p>🇪🇺 EUR: {rates.EUR.toFixed(2)} €</p>
        <p>🇬🇧 GBP: {rates.GBP.toFixed(2)} £</p>
        <p>🇯🇵 JPY: {rates.JPY.toFixed(2)} ¥</p>
        <p>🇨🇳 CNY: {rates.CNY.toFixed(2)} ¥</p>
      </div>
    </div>
  );
}