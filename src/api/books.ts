import type { BookSearchParams, BookSearchResponse } from '../types/book';
import { kakaoGet } from './client';

export const BOOK_PAGE_SIZE = 10;

interface FetchBooksArgs extends BookSearchParams {
  page: number;
  signal?: AbortSignal;
}

// signal 을 넘겨 검색어가 바뀌면 이전 요청을 취소
export function fetchBooks({ query, target, page, signal }: FetchBooksArgs) {
  return kakaoGet<BookSearchResponse>('/v3/search/book', {
    params: { query, target, page, size: BOOK_PAGE_SIZE },
    signal,
  });
}
