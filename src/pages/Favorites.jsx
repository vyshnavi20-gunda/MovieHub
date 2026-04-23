import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
    const { favorites } = useContext(FavoritesContext);

    return (
        <div className="grid">
            {favorites.map((m) => (
                <MovieCard key={m.id} movie={m} />
            ))}
        </div>
    );
}