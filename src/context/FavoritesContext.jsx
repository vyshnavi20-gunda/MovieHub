import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(
        JSON.parse(localStorage.getItem("fav")) || []
    );

    useEffect(() => {
        localStorage.setItem("fav", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (movie) => {
        const exists = favorites.find((m) => m.id === movie.id);

        if (exists) {
            setFavorites(favorites.filter((m) => m.id !== movie.id));
        } else {
            setFavorites([...favorites, movie]);
        }
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};