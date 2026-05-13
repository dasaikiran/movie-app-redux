import { useDispatch } from "react-redux"
import { setSearchValue,setSearchSuggest  } from "../../slices/movieSlice"
import { getSearchMovie } from "../../api/movies"

export const SearchDropdown = ({ arr}) => {
    let newArr = arr
    const dispatch = useDispatch()
    const onItemClick = (title) => {
        dispatch(setSearchValue(title))
        dispatch(setSearchSuggest([]))
        dispatch(getSearchMovie(title))
    }
    return (
        <>
            {newArr?.length > 0 &&
                (<ul style={{ width: 340, backgroundColor: 'white', border: '2px solid black', position: 'absolute', listStyleType: 'none', padding: '10px' }}>

                    {
                        newArr.map(item => (
                            <li onClick={() => onItemClick(item.Title)} style={{ color: 'black', textAlign: "left", cursor: 'pointer' }}>{item.Title}</li>
                        ))
                    }
                </ul>)}
        </>
    )
}