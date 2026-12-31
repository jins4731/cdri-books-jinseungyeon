import styled from 'styled-components';
import type { Book } from '../../types/book';
import EmptyState from '../common/EmptyState';
import BookList from './BookList';

const Count = styled.p<{ $gapTop: number }>`
  display: flex;
  gap: 16px;
  margin: ${({ $gapTop }) => $gapTop}px 0 36px;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.textPrimary};

  strong { color: ${({ theme }) => theme.colors.primary}; font-weight: 500; }
`;

interface Props {
  label: string;
  totalCount: number;
  books: Book[];
  emptyMessage: string;
  isWished: (isbn: string) => boolean;
  onToggleWish: (book: Book) => void;
  hasMore?: boolean;
  isFetchingMore?: boolean;
  onEndReached?: () => void;
  /** 위 요소와의 간격(px) */
  gapTop?: number;
}

export default function BookResults({ label, totalCount, books, emptyMessage, gapTop = 24, ...listProps }: Props) {
  return (
    <section>
      <Count $gapTop={gapTop}>
        <span>{label}</span>
        <span>
          총 <strong>{totalCount.toLocaleString()}</strong>건
        </span>
      </Count>
      {books.length === 0 ? <EmptyState message={emptyMessage} /> : <BookList books={books} {...listProps} />}
    </section>
  );
}
