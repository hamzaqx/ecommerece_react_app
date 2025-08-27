import { usePhotoContext } from "../context/photoContext";

function ItemCard({photo}){
    const {addToFavorites, removeFromFavorites, isFavorite} = usePhotoContext();

    function handleCardClick(){
            //alert("photo clicked: " + photo.id)
    }

    function favoriteBtnClick(e){
            e.stopPropagation();
            e.preventDefault();

            if(isFavorite(photo.id)){
                removeFromFavorites(photo.id)
            }
            else{
                addToFavorites(photo)
            }
    }

    return <div className="ItemCard" onClick={handleCardClick}>
        <div className="ItemCardImage">
            <img src={photo.src.medium} alt={photo.alt}/>
            
            <div className="ItemCardFavoriteButton">
                <button onClick={favoriteBtnClick}>
                    <i className="fa-solid fa-heart" style={isFavorite(photo.id) ? {color: "#ff0000"} : {color: "#000000"}}></i>
                </button>
            </div>
        </div>
        <div className="ItemCardDetails">
            <h3>{photo.alt}</h3>
            <p>{photo.photographer}</p>
            <p>{photo.width} x {photo.height}</p>
        </div>
    </div>
}

export default ItemCard;