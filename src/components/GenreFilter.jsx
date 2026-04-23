import { useEffect, useState } from "react";
import { getGenres } from "../api/tmdb";

export default function GenreFilter({ selected, setSelected }) {
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        getGenres().then((data) => setGenres(data.genres || []));
    }, []);

    return (
        <div className="genre-container">
            {genres.map((g) => (
                <button
                    key={g.id}
                    className={selected === g.id ? "active-genre" : ""}
                    onClick={() => setSelected(g.id)}
                >
                    {g.name}
                </button>
            ))}
        </div>
    );
}