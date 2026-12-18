const BASE_URL = 'https://learn.codeit.kr/api/watchit';

// TODO 1: 영화 목록을 받아 오는 getMovies(q) 함수 만들기 (q가 있으면 검색)
export async function getMovies(q){
    const query = q ? `?q=${encodeURIComponent(q)}` : '';
    const res = await fetch(`${BASE_URL}/movies`)
    if (!res.ok) throw new Error('영화 목록을 불러오지 못했습니다.');
    const { results } = await res.json();
    return results;
}
// TODO 2: 영화 한 편을 받아 오는 getMovie(id) 함수 만들기
export async function getMovie(id) {
    const res = await fetch(`${BASE_URL}/movies/${id}`);
    if (!res.ok) throw new Error('영화 정보를 불러오지 못했습니다.');
    return res.json();
}
// TODO 3: 응답이 실패하면(res.ok가 false) 에러 던지기
// if (!res.ok) {
//     throw new Error('영화 목록을 불러오지 못했습니다.');
// }
// return res.json();