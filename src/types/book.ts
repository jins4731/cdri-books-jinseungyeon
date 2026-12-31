// https://developers.kakao.com/docs/latest/ko/daum-search/dev-guide#search-book

/** 상세검색 필드. 없으면 전체 검색 */
export type SearchTarget = 'title' | 'person' | 'publisher';

export interface Book {
  title: string;
  contents: string;
  url: string;
  /** "ISBN10 ISBN13" 형태로 공백 구분되어 옴 */
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  price: number;
  /** 할인가 — 판매 중이 아니면 -1 */
  sale_price: number;
  thumbnail: string;
  status: string;
}

export interface BookSearchMeta {
  total_count: number;
  pageable_count: number;
  is_end: boolean;
}

export interface BookSearchResponse {
  meta: BookSearchMeta;
  documents: Book[];
}

export interface BookSearchParams {
  query: string;
  target?: SearchTarget;
}
