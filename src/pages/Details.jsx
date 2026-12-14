import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Details.css";
import { MOVIES_API_URL } from "../config/api";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`${MOVIES_API_URL}/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p className="loading-text">Loading film details…</p>
      </div>
    );
  }

  return (
    <div className="details-page page-enter">
      <div className="details-container">
        <Link to="/" className="back-btn">← Back to films</Link>

        <div className="details-card">
          <div className="details-poster-wrap">
            <img
              src={movie.image || "https://placehold.co/300x450/e8ddd4/8a7968?text=No+Image"}
              className="details-poster"
            />
          </div>

          <div className="details-info">
            <div className="details-meta">
              {movie.year && <span className="meta-tag">{movie.year}</span>}
            </div>

            <h1 className="details-title">{movie.title}</h1>

            <div className="details-rating">
              <span className="rating-star-big">★</span>
              <span className="rating-number">{movie.rating?.toFixed(1)}</span>
              <span className="rating-max">&nbsp;/ 10</span>
            </div>

            <div className="details-divider" />

            <p className="details-overview">{movie.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;