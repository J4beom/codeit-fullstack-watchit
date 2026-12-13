export default async function Search({ searchParams }) {
  const { q } = await searchParams;

  return (
    <>
      <h1>watchit</h1>
      <h2>{q} 검색 결과</h2>
    </>
  );
}
