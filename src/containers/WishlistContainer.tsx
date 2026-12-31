import { BOOK_PAGE_SIZE } from '../api/books';
import BookResults from '../components/book/BookResults';
import { useWishlist } from '../contexts/WishlistContext';
import { useClientPagination } from '../hooks/useClientPagination';

export default function WishlistContainer() {
  const { wishlist, isWished, toggleWish } = useWishlist();
  const { visibleItems, hasMore, loadMore } = useClientPagination(wishlist, BOOK_PAGE_SIZE);

  return (
    <BookResults
      label="찜한 책"
      totalCount={wishlist.length}
      books={visibleItems}
      emptyMessage="찜한 책이 없습니다."
      hasMore={hasMore}
      onEndReached={loadMore}
      isWished={isWished}
      onToggleWish={toggleWish}
      gapTop={4}
    />
  );
}
