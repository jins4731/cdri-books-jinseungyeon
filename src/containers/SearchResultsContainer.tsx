import BookResults from '../components/book/BookResults';
import { useWishlist } from '../contexts/WishlistContext';
import { useSuspenseBookSearch } from '../queries/useSuspenseBookSearch';
import type { BookSearchParams } from '../types/book';

// 로딩·에러는 상위 AsyncBoundary 가 처리
export default function SearchResultsContainer({ params }: { params: BookSearchParams }) {
  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } = useSuspenseBookSearch(params);
  const { isWished, toggleWish } = useWishlist();

  return (
    <BookResults
      label="도서 검색 결과"
      totalCount={data.totalCount}
      books={data.books}
      emptyMessage="검색된 결과가 없습니다."
      hasMore={hasNextPage}
      isFetchingMore={isFetchingNextPage}
      onEndReached={fetchNextPage}
      isWished={isWished}
      onToggleWish={toggleWish}
    />
  );
}
