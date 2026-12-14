import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../redux/slices/moviesSlices";
import MovieCard from "../components/MovieCard";
import "./Home.css";

function Home() {
  const dispatch = useDispatch();
  const { movies, isLoading } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p className="loading-text">Fetching films…</p>
      </div>
    );
  }

  return (
    <main className="home page-enter">
      <div className="home-header">
        <p className="home-label">🎬 Now Playing</p>
        <h1 className="home-title">In Theatres</h1>
        <p className="home-subtitle">{movies.length} films currently showing</p>
        <div className="header-rule" />
      </div>
      <div className="movies-grid">
        {movies.map((movie, i) => (
          <MovieCard key={movie.id} movie={movie} index={i} />
        ))}
      </div>
    </main>
  );
}

export default Home;
