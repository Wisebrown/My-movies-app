import MovieSlide from "./MovieSlide";
import horror from "../data/horrorMovies";
function horrorpage(){
    return(
        <MovieSlide movies={horror}/>
    );
}

export default horrorpage;