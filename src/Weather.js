import React, { useState, useEffect } from "react";

function Weather() {
  const [city, setCity] = useState("Mumbai");          
  const [weather, setWeather] = useState(null);        
  const [inputCity, setInputCity] = useState("");      

  useEffect(() => {
    const controller = new AbortController(); // for cleanup

    const fetchWeather = async () => {
      try {
        const response = await fetch(
          `https://api.weatherbit.io/v2.0/current?city=${city}&key=955f6feb47514c0288290cd59e1fede8	`,
          { signal: controller.signal }
        );

        const data = await response.json();
        setWeather(data.data[0]); // Weatherbit stores weather inside data[0]
      } catch (err) {
        if (err.name !== "AbortError") {
          console.log("Error fetching:", err);
        }
      }
    };

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [city]); // refetch when city changes

  const handleSearch = () => {
    if (inputCity.trim() !== "") {
      setCity(inputCity);
      setInputCity("");
    }
  };

  return (
    <div>
      <h2>Weather Dashboard</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={inputCity}
        onChange={(e) => setInputCity(e.target.value)}
      />

      <button onClick={handleSearch}>Get Weather</button>

      {weather && (
        <div>
          <h3>{weather.city_name}</h3>
          <p>Temperature: {weather.temp}°C</p>
          <p>Weather: {weather.weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
