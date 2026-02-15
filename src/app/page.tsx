"use client";

import React, { useState } from 'react';

// Define what the weather data looks like for TypeScript
interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
  sys: {
    country: string;
  };
}

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔑 PASTE YOUR KEY INSIDE THE QUOTES BELOW
  const API_KEY = "e8850a3e10369f8d8d7e965b9b109f2d"; 

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      if (res.ok) {
        setWeather(data);
      } else {
        setError(data.message || "City not found");
        setWeather(null);
      }
    } catch (err) {
      setError("Network error. Check your connection.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white p-4 font-sans">
      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6">Weather Explorer</h1>
        
        <div className="flex flex-col gap-3">
          <input 
            type="text" 
            placeholder="Enter city..." 
            className="p-4 rounded-xl text-black outline-none border-2 border-transparent focus:border-blue-500 transition-all"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
          />
          <button 
            onClick={fetchWeather}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold transition-all disabled:opacity-50"
          >
            {loading ? "Searching..." : "Get Weather"}
          </button>
        </div>

        {error && (
          <div className="mt-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {weather && (
          <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
            <h2 className="text-2xl font-semibold text-blue-400">
              {weather.name}, {weather.sys.country}
            </h2>
            <p className="text-6xl font-extrabold my-4">
              {Math.round(weather.main.temp)}°C
            </p>
            <img 
  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
  alt="weather icon" 
  className="mx-auto w-20 h-20"
/>
            <p className="text-lg capitalize text-slate-300">
              {weather.weather[0].description}
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/5 text-sm">
              <div>
                <p className="text-slate-500">Humidity</p>
                <p className="font-bold">{weather.main.humidity}%</p>
              </div>
              <div>
                <p className="text-slate-500">Wind</p>
                <p className="font-bold">{weather.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}