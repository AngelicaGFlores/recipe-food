import { useContext } from "react";
import { FavContext } from "./FavContext";


function FavoriteList() {
    const { favorites } = useContext(FavContext)
    return (
        <>
            <h2>Favorite List</h2>
        </>
    )

}

export default FavoriteList