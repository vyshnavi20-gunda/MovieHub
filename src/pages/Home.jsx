import { useEffect, useState } from "react";
import { getTrending, searchMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import useDebounce from "../hooks/useDebounce";

export default function Home() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedGenre, setSelectedGenre] = useState(null);

    const debounced = useDebounce(search, 500);

    useEffect(() => {
        const load = async () => {
            let data;

            if (debounced) {
                data = await searchMovies(debounced);
            } else {
                data = await getTrending();
            }

            let results = data.results || [];
            if (selectedGenre) {
                results = results.filter((m) =>
                    m.genre_ids?.includes(selectedGenre)
                );
            }

            setMovies(results);
        };

        load();
    }, [debounced, selectedGenre]);

    return (
        <>
            <SearchBar value={search} setValue={setSearch} />

            <GenreFilter
                selected={selectedGenre}
                setSelected={setSelectedGenre}
            />

            <div className="grid">
                {movies.map((m) => (
                    <MovieCard key={m.id} movie={m} />
                ))}
            </div>
        </>
    );
}