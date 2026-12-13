import Link from 'next/link';

export default async function Movie({ params }) {
  const { id } = await params;

  return (
    <>
      Movie 페이지 #{id}
      <Link href="/">홈으로</Link>
    </>
  );
}
