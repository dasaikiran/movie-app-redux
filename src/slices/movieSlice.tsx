import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    movies : [],
    searchValue: '',
    searchSuggestArr: []
}

const movieSlice = createSlice({
    name: 'movies',
    initialState,
    reducers:{
        setMovies: (state,action) => {
            state.movies = action.payload
        },
        setSearchValue: (state, action) =>{
            state.searchValue = action.payload
        },
        setSearchSuggest: (state,action) =>{
            state.searchSuggestArr = action.payload
        }
    }

})

export const { setMovies, setSearchValue, setSearchSuggest } = movieSlice.actions

export default movieSlice.reducer