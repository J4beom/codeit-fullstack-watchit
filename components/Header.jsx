import { Suspense } from 'react';
import Link from 'next/link';
import HeaderSearch from './HeaderSearch';
import SearchForm from './SearchForm';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} href="/">
          watchit
        </Link>
        <Suspense fallback={<SearchForm />}>
          <HeaderSearch />
        </Suspense>
        <Link className={styles.settings} href="/settings">
          설정
        </Link>
      </div>
    </header>
  );
}
