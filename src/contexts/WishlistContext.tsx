import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Book } from '../types/book';

interface WishlistContextValue {
  wishlist: Book[];
  isWished: (isbn: string) => boolean;
  toggleWish: (book: Book) => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useLocalStorage<Book[]>('wishlist', []);

  const wishedIsbns = useMemo(() => new Set(wishlist.map((b) => b.isbn)), [wishlist]);

  const isWished = useCallback((isbn: string) => wishedIsbns.has(isbn), [wishedIsbns]);

  const toggleWish = useCallback(
    (book: Book) => {
      setWishlist((prev) =>
        prev.some((b) => b.isbn === book.isbn)
          ? prev.filter((b) => b.isbn !== book.isbn)
          : [book, ...prev],
      );
    },
    [setWishlist],
  );

  const value = useMemo(() => ({ wishlist, isWished, toggleWish }), [wishlist, isWished, toggleWish]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist는 WishlistProvider 안에서 사용해야 합니다.');
  return ctx;
}
