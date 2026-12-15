'use client';

import { useSearchParams } from 'next/navigation';
import SearchForm from './SearchForm';

// 레이아웃은 searchParams를 받지 못하므로 주소의 검색어를 훅으로 읽는다
export default function HeaderSearch() {
  const q = useSearchParams().get('q') ?? '';

  return <SearchForm key={q} initialValue={q} />;
}
