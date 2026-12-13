import './globals.css';
import Header from '@/components/Header';
import Container from '@/components/Container';

export const metadata = {
  title: {
    default: 'watchit',
    template: '%s - watchit',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <Container>{children}</Container>
      </body>
    </html>
  );
}
