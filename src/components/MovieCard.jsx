import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
    const { favorites, toggleFavorite } = useContext(FavoritesContext);

    const isFav = favorites.some((m) => m.id === movie.id);

    return (
        <div className="movie-card">
            <Link to={`/movie/${movie.id}`}>
                <img
                    src={
                        movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : "https://via.placeholder.com/300x450?text=No+Image"
                    }
                    alt={movie.title}
                />
            </Link>

            <div className="movie-info">
                <h4>{movie.title}</h4>
                <p>⭐ {movie.vote_average}</p>
            </div>

            <button className="fav-btn" onClick={() => toggleFavorite(movie)}>
                {isFav ? "❤️" : "🤍"}
            </button>
        </div>
    );
}