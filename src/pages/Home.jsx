import ItemCard from "../components/ItemCard"
import PaginationBar from "../components/PaginationBar";
import { useState, useEffect } from "react";
import { getImagesAsync, searchImagesAsync, getImagesByURLAsync } from "../services/api";

function Home() {
  
    const [searchQuery, setSearchQuery] = useState("");
    const [photos, setPhotos] = useState([]);
    const [photosPagination, setPhotosPagination] = useState({});
    const [perPage, setPerPage] = useState(20);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {   
      loadPhotos();
    }, [])

    useEffect(() => {   
      handleSearch();
    }, [perPage])

    const loadPhotos = async() => {
        try{
          const curatedPhotos = await getImagesAsync(perPage);
          setPhotos(curatedPhotos.photos);
          setPhotosPagination({
            page: curatedPhotos.page,
            per_page: curatedPhotos.per_page,
            total_results: curatedPhotos.total_results,
            next_page: curatedPhotos.next_page,
            prev_page: curatedPhotos.prev_page,
          })
        }
        catch(err){
          console.log(err)
          setError("Failed to load images")
        }
        finally{
          setLoading(false);
        }
      }

    const handleSearchForm = async (e) => {
        e.preventDefault()
        handleSearch();
    }

    const handleSearch = async () => {
        if(!searchQuery.trim()){
          loadPhotos();
          return
        } 
        if(loading) return
        
        setLoading(true);
        try{
          const searchResults = await searchImagesAsync(searchQuery, perPage);
          setError(null);
          setPhotos(searchResults.photos);
          setPhotosPagination({
            page: searchResults.page,
            per_page: searchResults.per_page,
            total_results: searchResults.total_results,
            next_page: searchResults.next_page,
            prev_page: searchResults.prev_page,
          })
        }
        catch(err){
          console.log(err);
          setError(err);
        }
        finally{
          setLoading(false);
        }
    }

    const onNext = async () => {
      if(!photosPagination.next_page) return

      setLoading(true);
      try{
          const searchResults = await getImagesByURLAsync(photosPagination.next_page);
          setError(null);
          setPhotos(searchResults.photos);
          setPhotosPagination({
            page: searchResults.page,
            per_page: searchResults.per_page,
            total_results: searchResults.total_results,
            next_page: searchResults.next_page,
            prev_page: searchResults.prev_page,
          })
      }
      catch(err){
          console.log(err);
          setError(err);
      }
      finally{
          setLoading(false);
      }
    }

    const onPrev = async () => {
      if(!photosPagination.prev_page) return

      setLoading(true);
      try{
          const searchResults = await getImagesByURLAsync(photosPagination.prev_page);
          setError(null);
          setPhotos(searchResults.photos);
          setPhotosPagination({
            page: searchResults.page,
            per_page: searchResults.per_page,
            total_results: searchResults.total_results,
            next_page: searchResults.next_page,
            prev_page: searchResults.prev_page,
          })
      }
      catch(err){
          console.log(err);
          setError(err);
      }
      finally{
          setLoading(false);
      }
    }

  return (
    <>
    <div className="SearchForm">
        <form onSubmit={handleSearchForm}>
            <input 
            placeholder="search"
            type="text"
            className="SearchInput" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}/>

              <button 
              type="submit" 
              className="SeachButton">
                Search
                </button>
        </form>
    </div>

    <div className="ItemsGroup">
      {loading && <div>Loading...</div>}
      {error && <div>{error}</div>}
      {photos.map((photo) => <ItemCard photo={photo} key={photo.id}/>)}
    </div>

    <PaginationBar 
    photosPagination={photosPagination} 
    onNext={() => onNext()}
    onPrev={() => onPrev()}
    setPerPageChange={(value) => setPerPage(value)}
    />      
    </>
  );
}

export default Home;