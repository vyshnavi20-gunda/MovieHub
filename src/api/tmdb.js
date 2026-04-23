const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";

export const getTrending = async () => {
    const res = await fetch(`${BASE}/trending/movie/week?api_key=${API_KEY}`);
    return res.json();
};

export const searchMovies = async (q) => {
    const res = await fetch(`${BASE}/search/movie?api_key=${API_KEY}&query=${q}`);
    return res.json();
};

export const getMovieDetails = async (id) => {
    const res = await fetch(
        `${BASE}/movie/${id}?api_key=${API_KEY}`
    );
    return res.json();
};

export const getGenres = async () => {
    const res = await fetch(
        `${BASE}/genre/movie/list?api_key=${API_KEY}`
    );
    return res.json();
};