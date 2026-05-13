import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export function MovieCard({movie}) {
  return (
    <Card sx={{ maxWidth: 400 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="300"
        image={movie.poster_path}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {movie.original_title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {movie.overview}
        </Typography>
      </CardContent>
      <div style={{display: 'flex', flexDirection: 'column', alignItems:'start', padding:'16px'}}>
        <p>popularity : {movie.popularity}</p>
        <p>release_date : {movie.release_date}</p>
      </div>
    </Card>
  );
}
