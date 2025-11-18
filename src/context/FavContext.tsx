import { Children, createContext } from "react";

export const FavContext = createContext()

function FavProvider({ children }) {
    const [favorites.setFavorites] = useState([])
    //ad a favorite
    function addFav(recipe) {
        setFavorites((prev)=> [...prev, recipe])

    }
    
    // //remove a favorite
    // function removeFav(){

    // }

    // //is it a favorite?
    // function isFav() {
        
    // }


    return (
        <FavContext.Provider value={}>
        {children}
    </FavContext.Provider>
)

}