const BASE_URL = 'https://learn.codeit.kr/api/watchit';

export async function getMovies(q) {
  const query = q ? `?q=${encodeURIComponent(q)}` : '';
  const res = await fetch(`${BASE_URL}/movies${query}`);
  if (!res.ok) throw new Error('영화 목록을 불러오지 못했습니다.');
  const { results } = await res.json();
  return results;
}

export async function getMovie(id) {
  const res = await fetch(`${BASE_URL}/movies/${id}`);
  if (res.status === 404) return null; // 없는 영화
  if (!res.ok) throw new Error('영화 정보를 불러오지 못했습니다.');
  return res.json();
}

export async function getMovieReviews(movieId) {
  const res = await fetch(`${BASE_URL}/movie_reviews?movieId=${movieId}`, {
    cache: 'no-store', // 항상 최신 리뷰를 받는다
  });
  if (!res.ok) throw new Error('리뷰 목록을 불러오지 못했습니다.');
  const { results } = await res.json();
  // API의 성별 필드 sex를 앱에서 쓰는 이름 gender로 바꾼다
  return results.map(({ sex, ...review }) => ({ ...review, gender: sex }));
}
