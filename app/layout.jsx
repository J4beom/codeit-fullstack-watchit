import { Noto_Sans_KR } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Container from '@/components/Container';

const notoSansKR = Noto_Sans_KR({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'watchit',
    template: '%s - watchit',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className={notoSansKR.className}>
      <body>
        <Header />
        <Container>{children}</Container>
      </body>
    </html>
  );
}
