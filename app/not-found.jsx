import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={styles.notFound}>
      <p className={styles.content}>
        찾을 수 없는 페이지입니다.
        <br />
        요청하신 페이지가 사라졌거나, 잘못된 경로를 이용하셨어요 :)
      </p>
      <Link className={styles.button} href="/">
        홈으로 이동
      </Link>
    </div>
  );
}
