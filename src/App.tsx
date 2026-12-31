import { useState } from 'react';
import Header, { type PageKey } from './components/layout/Header';
import SearchPage from './pages/SearchPage';
import WishlistPage from './pages/WishlistPage';

// 화면이 2개뿐이라 라우터 없이 state 로 전환
export default function App() {
  const [page, setPage] = useState<PageKey>('search');

  return (
    <>
      <Header current={page} onNavigate={setPage} />
      {page === 'search' ? <SearchPage /> : <WishlistPage />}
    </>
  );
}
