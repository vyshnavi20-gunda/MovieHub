import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../api/tmdb";

export default function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        getMovieDetails(id).then(setMovie);
    }, [id]);

    if (!movie) return <p>Loading...</p>;

    return (
        <div style={{ padding: "20px" }}>
            <h2>{movie.title}</h2>

            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
            />

            <p>{movie.overview}</p>
        </div>
    );
}