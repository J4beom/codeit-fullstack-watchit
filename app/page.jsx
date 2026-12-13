import MovieList from '@/components/MovieList';
import { getMovies } from '@/lib/api';

export default async function Home() {
  const movies = await getMovies();

  return <MovieList movies={movies} />;
}
