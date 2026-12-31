import { useSuspenseInfiniteQuery } from '@tanstack/react-query';
import { fetchBooks } from '../api/books';
import type { BookSearchParams } from '../types/book';
import { bookKeys } from './bookKeys';

// Suspense 쿼리에는 enabled 가 없어서, 검색 전에는 이 훅을 호출하지 않음
export function useSuspenseBookSearch(params: BookSearchParams) {
  return useSuspenseInfiniteQuery({
    queryKey: bookKeys.search(params),
    queryFn: ({ pageParam, signal }) => fetchBooks({ ...params, page: pageParam, signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.meta.is_end ? undefined : lastPageParam + 1,
    select: (data) => ({
      books: data.pages.flatMap((page) => page.documents),
      totalCount: data.pages[0]?.meta.total_count ?? 0,
    }),
  });
}
