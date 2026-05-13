import Navbar from "../../components/Navbar"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { getMovies } from "../../api/movies"
import { MovieCard } from '../../components/MovieCard'
import { Stack } from "@mui/material"
import { getMoviesBySearch } from "../../api/movies"

export const Home = () => {
    const dispatch = useDispatch()
    const {movies, searchValue} = useSelector(state => state.movies)
    console.log(searchValue)
    useEffect(() => {
        dispatch(getMovies());
    }, [])

    return (
        <>
        <Navbar />
        <Stack sx={{
            padding: '30px',
            flexDirection: 'row',
            gap: '30px',
            flexWrap: 'wrap',
        }} >
        {
            movies?.length>0 && (
            movies.map(item => {
                return (
                    <MovieCard key={item.id} movie={item} />
                )
            })
        )
        }
        </Stack>
        </>
    )
}
