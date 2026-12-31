import { useState } from 'react';
import BookResults from '../components/book/BookResults';
import AsyncBoundary from '../components/common/AsyncBoundary';
import SearchToolbar from '../components/search/SearchToolbar';
import { useWishlist } from '../contexts/WishlistContext';
import { useSearchHistory } from '../hooks/useSearchHistory';
import type { BookSearchParams, SearchTarget } from '../types/book';
import SearchResultsContainer from './SearchResultsContainer';

export default function SearchContainer() {
  const [keyword, setKeyword] = useState('');
  const [searchParams, setSearchParams] = useState<BookSearchParams | null>(null);
  // 전체 검색과 상세검색은 동시에 진행할 수 없어, 전체 검색 시 상세검색 조건을 초기화
  const [detailResetKey, setDetailResetKey] = useState(0);
  const { history, addKeyword, removeKeyword } = useSearchHistory();
  const { isWished, toggleWish } = useWishlist();

  function handleSearch(query: string) {
    addKeyword(query);
    setDetailResetKey((prev) => prev + 1);
    setSearchParams({ query });
  }

  // 상세검색 시에는 전체 검색어를 초기화
  function handleDetailSearch(query: string, target: SearchTarget) {
    setKeyword('');
    setSearchParams({ query, target });
  }

  return (
    <>
      <SearchToolbar
        keyword={keyword}
        onKeywordChange={setKeyword}
        onSearch={handleSearch}
        onDetailSearch={handleDetailSearch}
        history={history}
        onRemoveHistory={removeKeyword}
        detailResetKey={detailResetKey}
      />

      {searchParams ? (
        // 검색 조건이 바뀌면 다시 마운트해 이전 에러·펼침 상태를 초기화
        <AsyncBoundary key={JSON.stringify(searchParams)}>
          <SearchResultsContainer params={searchParams} />
        </AsyncBoundary>
      ) : (
        <BookResults
          label="도서 검색 결과"
          totalCount={0}
          books={[]}
          emptyMessage="검색된 결과가 없습니다."
          isWished={isWished}
          onToggleWish={toggleWish}
        />
      )}
    </>
  );
}
