'use client';

export default function Error({ retry }) {
  return (
    <div>
      <h2>문제가 발생했습니다.</h2>
      <button onClick={() => retry()}>다시 시도</button>
    </div>
  );
}
