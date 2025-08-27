import { usePhotoContext } from "../context/photoContext";
import ItemCard from "../components/ItemCard";

function Favorite(){

    const {favorites} = usePhotoContext();

    return(
        <>
            <h1>Favorite page</h1>

            <div className="ItemsGroup">
                {favorites.length === 0 
                ? <h3>Photos added in favorites will appear here</h3> 
                : favorites.map((photo) => <ItemCard photo={photo} key={photo.id}/>)}
            </div>
        </>
    )
}

export default Favorite;