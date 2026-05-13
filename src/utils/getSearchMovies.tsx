export const getSearchMovies = (movies, value) =>{
    const filteredMovies = value?.length>0 ? 
    (movies?.length>0 && movies.filter(movie => 
        movie.original_title.toLowerCase().includes(value.toLowerCase())
    )): movies 
    return filteredMovies
}   