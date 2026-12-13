// 숫자 타입의 날짜(밀리초)를 한국식 날짜 표기로 바꿉니다. 예: 2023. 2. 13.
export default function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('ko-KR');
}
