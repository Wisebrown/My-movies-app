import MovieSlide from "./MovieSlide";
import action from '../data/actionMovies';
function Actionpage(){
    return(
        <MovieSlide 
        movies={action} 
        path={"action"}
        category={"Action"}
        />
    );
}

export default Actionpage;