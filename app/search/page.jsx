// 'use client';
import Link from 'next/link';

export default async function SearchPage({searchParams}) {
    const { q } = await searchParams
    // const search = searchParams.get('q');
    return(
        <>
            <h1>검색 페이지</h1>
            <h1>{q} 검색 결과</h1>
            <Link href="/">홈으로</Link>
        </>
    )
};
