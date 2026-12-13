// TODO 1: 이 컴포넌트가 브라우저에서 동작하도록 선언 추가
import { useState } from 'react';

export default function SearchForm({ initialValue = '' }) {
  const [value, setValue] = useState(initialValue);

  function handleChange(e) {
    setValue(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO 2: 검색어를 입력하면 q 쿼리스트링과 함께 /search 페이지로 이동
    //         예: "슬램" 검색 → /search?q=슬램
    // TODO 3: 검색어가 없으면 / 페이지로 이동
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="q" value={value} onChange={handleChange} />
      <button>검색</button>
    </form>
  );
}
