import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import NavbarSelector from '../NavbarSelector';
import { useDispatch, useSelector } from 'react-redux';
import { getMoviesBySearch, getSearchMovie } from '../../api/movies';
import { SearchDropdown } from '../Dropdown';
import { setSearchValue} from '../../slices/movieSlice';
import { useMemo } from 'react';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

const debounce = (callback, limit) => {
  let timerId;
  return function(...arg){
    clearTimeout(timerId)
    timerId = setTimeout(() => {
      callback(...arg)
    }, limit);
  }
}

export default function Navbar() {
  const dispatch = useDispatch()
  const { searchSuggestArr, searchValue } = useSelector(state => state.movies)
  const debouncedSearch = useMemo(
  () =>
      debounce((value) => {
        dispatch(getMoviesBySearch(value));
      }, 500),
    [dispatch]
  );
  const onSearchChange = (e) => {
    console.log("hello in search change")
    dispatch(setSearchValue(e.target.value))
    debouncedSearch(e.target.value);
  }
  const onSearchClick = (e)=>{
    console.log("hello in search click")
    if(e.key==='Enter'){
      dispatch(getSearchMovie(searchValue))
    }
  }
  console.log(searchSuggestArr)
  return (
    <Box>
      <AppBar position="static" sx={{padding: 2}}>
        <Toolbar>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ display: { xs: 'none', sm: 'block' } }}
          >
            MOVIES APP
          </Typography>
          <Search>
            <SearchIconWrapper >
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              onChange={onSearchChange}
              onKeyDown={onSearchClick}
              value={searchValue}
              placeholder="Search…"
              inputProps={{ 'aria-label': 'search' }}
            />
            <SearchDropdown arr={searchSuggestArr}/>
          </Search>
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
            <NavbarSelector />
            <NavbarSelector />
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
