import React, { useState } from "react";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "2ca9774a";

  const searchMovie = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Please enter a movie name");
      return;
    }

    setError("");
    setMovie(null);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?t=${query}&apikey=${API_KEY}`
      );
      const data = await response.json();

      if (data.Response === "False") {
        setError("Movie not found!");
      } else {
        setMovie(data);
      }
    } catch {
      setError("Error fetching movie.");
    }
  };

  // ▶ Load default movie (the one you sent: tt3896198)
  const loadDefaultMovie = async () => {
    const response = await fetch(
      `https://www.omdbapi.com/?i=tt3896198&apikey=${API_KEY}`
    );
    const data = await response.json();
    setMovie(data);
  };

  return (
    <div style={{ width: "400px", margin: "auto", padding: "20px" }}>
      <h2>🎬 Movie Search App</h2>

      <button onClick={loadDefaultMovie} style={{ marginBottom: "10px" }}>
        Load Default Movie
      </button>

      <form onSubmit={searchMovie}>
        <input
          type="text"
          placeholder="Enter movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {movie && (
        <div
          style={{
            marginTop: "20px",
            border: "1px solid gray",
            padding: "15px",
          }}
        >
          <h3>{movie.Title}</h3>
          <img src={movie.Poster} alt="poster" width="200" />

          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
        </div>
      )}
    </div>
  );
}

export default MovieSearch;
