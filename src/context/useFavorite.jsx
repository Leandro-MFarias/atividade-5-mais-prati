import { createContext, useContext, useState } from "react";


const FavoriteContext = createContext()

export function FavoriteProviter({ children }) {
  const [ favorites, setFavorites ] = useState([])

  return (
    <FavoriteContext.Provider value={{ favorites, setFavorites }}>
      {children}
    </FavoriteContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoriteContext);
  if(!context) return console.log("Erro");
  
  return context
}