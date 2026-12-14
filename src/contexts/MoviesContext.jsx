
import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { MOVIES_API_URL } from "../config/api";

// eslint-disable-next-line react-refresh/only-export-components
export const MoviesContext = createContext();

function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(MOVIES_API_URL)
      .then((res) => setMovies(res.data));
  }, []);

  const addMovie = async (movie) => {
    const res = await axios.post(MOVIES_API_URL, {
      title: movie.title,
      image: movie.image,
      rating: Number(movie.rating),
      year: movie.year,
      description: movie.description,
      isFavorite: false,
    });

    setMovies((prev) => [...prev, res.data]);
  };

  const deleteMovie = async (id) => {
    await axios.delete(`${MOVIES_API_URL}/${id}`);
    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <MoviesContext.Provider value={{ movies, addMovie, deleteMovie }}>
      {children}
    </MoviesContext.Provider>
  );
}

export default MoviesProvider;
