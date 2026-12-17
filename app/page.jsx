import Link from "next/link";

export default function Home() {
  return (
    <>
      <ul>
        <li><Link href="movies/abc">2번 영화 링크</Link></li>
        <li><Link href="settings/">settings 링크</Link></li>
        <li><Link href="search/">검색 결과</Link></li>
      </ul>
    </>
  );
}
