import { redirect } from 'next/navigation';
import MovieList from '@/components/MovieList';
import { getMovies } from '@/lib/api';
import styles from './page.module.css';

export async function generateMetadata({ searchParams }) {
  const { q } = await searchParams;
  return {
    title: q ? `${q} 검색 결과` : '검색',
  };
}

export default async function Search({ searchParams }) {
  const { q } = await searchParams;
  if (!q) redirect('/');

  const movies = await getMovies(q);

  return (
    <>
      <h1 className={styles.heading}>
        <span className={styles.keyword}>{q}</span> 검색 결과
      </h1>
      <MovieList movies={movies} />
    </>
  );
}
