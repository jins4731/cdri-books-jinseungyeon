import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import type { Book } from '../../types/book';
import Spinner from '../common/Spinner';
import BookItem from './BookItem';

// 접힘/펼침으로 항목 높이가 달라서 measureElement 로 실제 높이를 측정

const COLLAPSED_HEIGHT = 100;
const EXPANDED_HEIGHT = 344;

const List = styled.ul`
  position: relative;
  width: 100%;
`;

const Row = styled.li`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
`;

interface Props {
  books: Book[];
  hasMore?: boolean;
  isFetchingMore?: boolean;
  onEndReached?: () => void;
  isWished: (isbn: string) => boolean;
  onToggleWish: (book: Book) => void;
}

// isbn 이 비어 있는 도서가 있을 수 있어 index 를 보조 키로 사용
const getBookKey = (book: Book, index: number) => book.isbn || `${book.title}-${index}`;

export default function BookList({
  books,
  hasMore = false,
  isFetchingMore = false,
  onEndReached,
  isWished,
  onToggleWish,
}: Props) {
  const listRef = useRef<HTMLUListElement>(null);
  const [scrollMargin, setScrollMargin] = useState(0);
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(() => new Set());

  // window 스크롤 기준으로 위치를 계산하기 위한 목록 시작 지점
  useLayoutEffect(() => {
    setScrollMargin(listRef.current?.offsetTop ?? 0);
  }, []);

  const virtualizer = useWindowVirtualizer({
    count: books.length,
    estimateSize: (index) =>
      expandedKeys.has(getBookKey(books[index], index)) ? EXPANDED_HEIGHT : COLLAPSED_HEIGHT,
    getItemKey: (index) => getBookKey(books[index], index),
    overscan: 5,
    scrollMargin,
  });

  const virtualItems = virtualizer.getVirtualItems();
  const lastIndex = virtualItems[virtualItems.length - 1]?.index ?? -1;

  useEffect(() => {
    if (lastIndex >= books.length - 1 && hasMore && !isFetchingMore) onEndReached?.();
  }, [lastIndex, books.length, hasMore, isFetchingMore, onEndReached]);

  // 참조를 고정해 memo 된 BookItem 의 불필요한 리렌더링 방지
  const toggleExpand = useCallback((key: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  return (
    <>
      <List ref={listRef} style={{ height: virtualizer.getTotalSize() }}>
        {virtualItems.map((item) => {
          const book = books[item.index];
          const key = String(item.key);
          return (
            <Row
              key={key}
              data-index={item.index}
              ref={virtualizer.measureElement}
              style={{ transform: `translateY(${item.start - virtualizer.options.scrollMargin}px)` }}
            >
              <BookItem
                book={book}
                itemKey={key}
                expanded={expandedKeys.has(key)}
                onToggleExpand={toggleExpand}
                wished={isWished(book.isbn)}
                onToggleWish={onToggleWish}
              />
            </Row>
          );
        })}
      </List>
      {isFetchingMore && <Spinner />}
    </>
  );
}
