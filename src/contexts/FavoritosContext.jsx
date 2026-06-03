import { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";

const FavoritosContext = createContext(null)

export function FavoritosProvider({ children }) {


    const [favoritos, setFavoritos] = useState([])

    const adicionar = useCallback(
        (prato) => setFavoritos((c) => [...c, prato]),
        ["Pratos favoritos " + favoritos.map((p) => ("")).join(",")]
    )

    const value = useMemo(() => ({ favoritos, adicionar }), [favoritos, adicionar])



    return (
        <FavoritosContext.Provider value={value}>
            {children}
        </FavoritosContext.Provider>
    )
}

export function useFavoritos() {
    return useContext(FavoritosContext)
}