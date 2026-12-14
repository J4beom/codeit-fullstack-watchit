import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getMovie, getMovieReviews } from '@/lib/api';
import StarRating from '@/components/StarRating';
import MovieReviewList from '@/components/MovieReviewList';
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
  const [movie, movieReviews] = await Promise.all([
    getMovie(id),
    getMovieReviews(id),
  ]);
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
            preload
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
      <div className={styles.reviewSections}>
        <section>
          <h2 className={styles.sectionTitle}>내 리뷰 작성하기</h2>
          {/* TODO 3: 폼의 action에 서버 액션 연결하기 (movieId는 bind로 넘기기) */}
          <form className={styles.reviewForm}>
            <label className={styles.label}>
              성별
              <select name="gender">
                <option value="male">남성</option>
                <option value="female">여성</option>
              </select>
            </label>
            <label className={styles.label}>
              연령
              <select name="age">
                <option value="10">10대</option>
                <option value="20">20대</option>
                <option value="30">30대</option>
                <option value="40">40대</option>
                <option value="50">50대</option>
              </select>
            </label>
            <label className={styles.label}>
              별점
              <select name="starRating">
                <option value="1">1점</option>
                <option value="2">2점</option>
                <option value="3">3점</option>
                <option value="4">4점</option>
                <option value="5">5점</option>
              </select>
            </label>
            <button className={styles.submit}>작성하기</button>
          </form>
        </section>
        <section>
          <h2 className={styles.sectionTitle}>간단 리뷰</h2>
          <MovieReviewList movieReviews={movieReviews} />
        </section>
      </div>
    </>
  );
}
