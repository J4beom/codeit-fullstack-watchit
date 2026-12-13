import Image from 'next/image';
import Link from 'next/link';
import StarRating from './StarRating';
import styles from './MovieList.module.css';

export default function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p className={styles.empty}>찾는 영화가 없습니다.</p>;
  }

  return (
    <ul className={styles.movieList}>
      {movies.map((movie) => (
        <li key={movie.id} className={styles.item}>
          <Link className={styles.posterLink} href={`/movies/${movie.id}`}>
            <Image
              className={styles.poster}
              src={movie.posterUrl}
              alt={movie.title}
              fill
              sizes="(max-width: 640px) 50vw, 240px"
            />
          </Link>
          <div className={styles.info}>
            <h2 className={styles.title}>
              <Link href={`/movies/${movie.id}`}>{movie.title}</Link>
            </h2>
            <div className={styles.meta}>
              {movie.date} ・ {movie.country}
            </div>
            <div className={styles.rating}>
              <StarRating value={movie.starRating} />
              <span className={styles.score}>{movie.starRating}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
