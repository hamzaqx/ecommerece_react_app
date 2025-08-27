import {createContext, useContext, useState, useEffect  } from "react";

const photoContext = createContext();

export const usePhotoContext = () => useContext(photoContext);

export const PhotoContextProvier = ({children}) =>
{
    const [favorites, setFavorites] = useState([]);
    const [isInitalized, setInitalized] = useState(false);

    useEffect(() => {
        const storedFavorites = localStorage.getItem("favorites");
        if(storedFavorites)
             setFavorites(JSON.parse(storedFavorites))
        
        setInitalized(true);
    }, []);
    
    useEffect(() => {
        if(isInitalized)
            localStorage.setItem("favorites", JSON.stringify(favorites))
    }, [favorites]);
    

    const addToFavorites = (photo) => {
        setFavorites(prev => [...prev, photo]);
    }

    const removeFromFavorites = (photoId) => {
        setFavorites(prev => prev.filter(photo => photo.id !== photoId))
    }

    const isFavorite = (photoId) => {
        return favorites.some(photo => photo.id === photoId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return(
        <photoContext.Provider value={value}>
            {children}
        </photoContext.Provider>
    )
}