import MovieSlide from "./MovieSlide";
import horror from "../data/horrorMovies";
function Horrorpage(){
    return(
        <MovieSlide 
        movies={horror} 
        path={"horror"}
        category={"Horror"}
        />
    );
}

export default Horrorpage;