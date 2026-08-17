import MovieSlide from "./MovieSlide";
import sciFi from "../data/sciFiMovies";
function Sci_fiPage(){
    return(
        <MovieSlide 
        movies={sciFi} 
        path={"sci-fi"}
        category={"Sci-Fi"}
        />
    );
}

export default Sci_fiPage;