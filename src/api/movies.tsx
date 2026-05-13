import axios from 'axios'
import { setMovies, setSearchSuggest, setSearchValue } from '../slices/movieSlice';

export const getMovies = () => async (dispatch) => {
    const url = 'https://jsonfakery.com/movies/paginated';
    try{
        const {data: {data}}  = await axios(url)
        console.log(data)
        dispatch(setMovies(data))
    }catch(err){
        return err
    }
}
const url = "http://www.omdbapi.com/?apikey=b57463fc";

export const getMoviesBySearch = (value) => async (dispatch) => {
    try{
        if(value===''){
            console.log("now value is empty")
            dispatch(getMovies())
        }else{
        const {data} = await axios.get(url,{
            params : {
                s : value
            }
        })
        console.log(data)
        if(data.Response === 'True'){
            dispatch(setSearchSuggest(data.Search))
        }else{
            dispatch(setSearchSuggest([]))
        }
    }
    }catch(err){
        return err
    }
}

export const getSearchMovie = (value) => async (dispatch) =>{
    try{
        const {data} =await axios.get(url,{
            params : {
                t : value
            }
        })
        console.log("madhara here")
        console.log(data)
        const obj = [{
            poster_path: data.Poster,
            original_title: data.Title,
            overview: data.Plot,
            popularity: data.imdbRating,
            release_date: data.Released,
        }]
        if(data.Response==='True'){
        dispatch(setMovies(obj))
        }
    }catch(err){
        return err
    }
}