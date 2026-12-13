'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './SearchForm.module.css';

export default function SearchForm({ initialValue = '' }) {
  const [value, setValue] = useState(initialValue);
  const router = useRouter();

  function handleChange(e) {
    setValue(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!value) {
      router.push('/');
      return;
    }
    router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        name="q"
        value={value}
        onChange={handleChange}
        placeholder="영화 제목 검색"
      />
      <button className={styles.button}>검색</button>
    </form>
  );
}
