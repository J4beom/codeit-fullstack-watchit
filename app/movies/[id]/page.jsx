import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getMovie } from '@/lib/api';
import StarRating from '@/components/StarRating';
import styles from './page.module.css';

const labels = {
  rating: {
    12: '12세 이상',
    15: '15세 이상',
    19: '청소년 관람 불가',
    all: '전체 관람가',
  },
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);
  if (!movie) return {};
  return {
    title: movie.title,
  };
}

export default async function Movie({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);
  if (!movie) notFound();

  return (
    <>
      <div className={styles.header}>
        <div className={styles.posterContainer}>
          <Image
            className={styles.poster}
            src={movie.posterUrl}
            alt={movie.title}
            fill
            sizes="260px"
            priority
          />
        </div>
        <div className={styles.info}>
          <div className={styles.englishTitle}>{movie.englishTitle}</div>
          <h1 className={styles.title}>{movie.title}</h1>
          <table className={styles.infoTable}>
            <tbody>
              <tr>
                <th>개봉</th>
                <td>{movie.date}</td>
              </tr>
              <tr>
                <th>장르</th>
                <td>{movie.genre}</td>
              </tr>
              <tr>
                <th>국가</th>
                <td>{movie.country}</td>
              </tr>
              <tr>
                <th>등급</th>
                <td>{labels.rating[movie.rating]}</td>
              </tr>
              <tr>
                <th>러닝타임</th>
                <td>{movie.runningTime}분</td>
              </tr>
              <tr>
                <th>평점</th>
                <td>
                  <StarRating value={movie.starRating} /> {movie.starRating}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>소개</h2>
        <p className={styles.description}>{movie.description}</p>
      </section>
    </>
  );
}
