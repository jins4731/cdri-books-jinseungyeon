import { useCallback, useEffect, useState } from 'react';

export function useClientPagination<T>(items: T[], pageSize: number) {
  const [page, setPage] = useState(1);
  const visibleItems = items.slice(0, page * pageSize);
  const hasMore = visibleItems.length < items.length;

  // 찜 해제로 목록이 줄어 현재 페이지가 비면 페이지를 되돌림
  useEffect(() => {
    const maxPage = Math.max(1, Math.ceil(items.length / pageSize));
    if (page > maxPage) setPage(maxPage);
  }, [items.length, page, pageSize]);

  const loadMore = useCallback(() => setPage((prev) => prev + 1), []);

  return { visibleItems, hasMore, loadMore };
}
