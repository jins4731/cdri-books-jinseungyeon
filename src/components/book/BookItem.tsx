import { memo, type ReactNode } from 'react';
import styled from 'styled-components';
import type { Book } from '../../types/book';
import iconBook from '../../assets/icons/icon-book.png';
import { formatPrice, hasPrice, isOnSale } from '../../utils/format';
import Button from '../common/Button';
import { ChevronIcon, DetailHeartIcon, ListHeartIcon } from '../common/Icons';

const Item = styled.div`
  border-bottom: 1px solid ${({ theme }) => theme.colors.divider};
`;

const Thumb = styled.div<{ $w: number; $h: number }>`
  position: relative;
  flex-shrink: 0;
  width: ${({ $w }) => $w}px;
  height: ${({ $h }) => $h}px;
  background: ${({ theme }) => theme.colors.lightGray};

  > img { width: 100%; height: 100%; object-fit: cover; }
`;

// && 로 우선순위를 높여 Thumb 의 `> img` 규칙을 덮어씀
const Placeholder = styled.img`
  && {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 50%;
    height: auto;
    transform: translate(-50%, -50%);
    object-fit: contain;
  }
`;

const HeartButton = styled.button<{ $offset: number }>`
  position: absolute;
  top: ${({ $offset }) => $offset}px;
  right: ${({ $offset }) => $offset}px;
  line-height: 0;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  height: 100px;
  padding: 0 16px 0 48px;
`;

const RowInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 0;
  margin-left: 48px;

  strong {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: ${({ theme }) => theme.colors.textPrimary};
    ${({ theme }) => theme.typography.title3}
  }
  span {
    flex-shrink: 0;
    max-width: 40%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: ${({ theme }) => theme.colors.textSecondary};
    ${({ theme }) => theme.typography.body2}
  }
`;

const RowPrice = styled.p<{ $empty: boolean }>`
  flex-shrink: 0;
  margin: 0 56px 0 24px;
  color: ${({ $empty, theme }) => ($empty ? theme.colors.textSubtitle : theme.colors.textPrimary)};
  ${({ $empty, theme }) => ($empty ? theme.typography.body2 : theme.typography.title3)}
`;

const Buttons = styled.div`
  display: flex;
  gap: 8px;
`;

const Detail = styled.div`
  display: flex;
  padding: 24px 16px 40px 54px;
`;

const DetailBody = styled.div`
  flex: 1;
  min-width: 0;
  max-width: 360px;
  margin-left: 32px;
  padding-top: 20px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const DetailTitle = styled.p`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  column-gap: 16px;

  strong { font-size: 18px; font-weight: 700; line-height: 26px; }
  span {
    color: ${({ theme }) => theme.colors.textSubtitle};
    font-size: 14px;
    font-weight: 500;
    line-height: 22px;
  }
`;

const Intro = styled.div`
  margin-top: 16px;

  h4 { font-size: 14px; font-weight: 700; line-height: 26px; }
  p {
    margin-top: 12px;
    font-size: 10px;
    font-weight: 500;
    line-height: 16px;
    white-space: pre-wrap;
  }
`;

const DetailSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  width: 240px;
  margin-left: auto;
  padding-top: 2px;
`;

const PriceTable = styled.dl`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: auto 4px 28px 0;
`;

const PriceRow = styled.div<{ $strike?: boolean; $bold?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;

  dt {
    width: 37px;
    text-align: right;
    color: ${({ theme }) => theme.colors.textSubtitle};
    font-size: 10px;
    font-weight: 500;
    line-height: 22px;
  }
  dd {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 18px;
    line-height: 26px;
    font-weight: ${({ $bold }) => ($bold ? 700 : 350)};
    text-decoration: ${({ $strike }) => ($strike ? 'line-through' : 'none')};
  }
`;

interface Props {
  book: Book;
  itemKey: string;
  // 가상 스크롤로 언마운트되어도 유지되도록 펼침 상태는 BookList 에서 관리
  expanded: boolean;
  onToggleExpand: (key: string) => void;
  wished: boolean;
  onToggleWish: (book: Book) => void;
}

function BookItem({ book, itemKey, expanded, onToggleExpand, wished, onToggleWish }: Props) {
  const onSale = isOnSale(book.price, book.sale_price);
  const authors = book.authors.join(', ');

  const heartLabel = wished ? '찜 해제' : '찜하기';
  const toggle = () => onToggleWish(book);

  const thumbnail = (w: number, h: number, heart: ReactNode, offset: number) => (
    <Thumb $w={w} $h={h}>
      {book.thumbnail ? (
        <img src={book.thumbnail} alt={book.title} loading="lazy" />
      ) : (
        <Placeholder src={iconBook} alt="" />
      )}
      <HeartButton $offset={offset} aria-pressed={wished} aria-label={heartLabel} onClick={toggle}>
        {heart}
      </HeartButton>
    </Thumb>
  );

  const purchaseButton = (size: 'md' | 'lg') => (
    <Button as="a" href={book.url} target="_blank" rel="noopener noreferrer" $size={size}>
      구매하기
    </Button>
  );

  const detailToggle = (
    <Button $variant="secondary" aria-expanded={expanded} onClick={() => onToggleExpand(itemKey)}>
      상세보기 <ChevronIcon up={expanded} />
    </Button>
  );

  return (
    <Item>
      {expanded ? (
        <Detail>
          {thumbnail(210, 280, <DetailHeartIcon filled={wished} />, 8)}
          <DetailBody>
            <DetailTitle>
              <strong>{book.title}</strong>
              <span>{authors}</span>
            </DetailTitle>
            <Intro>
              <h4>책 소개</h4>
              <p>{book.contents || '소개 정보가 없습니다.'}</p>
            </Intro>
          </DetailBody>
          <DetailSide>
            {detailToggle}
            <PriceTable>
              <PriceRow $strike={onSale}>
                <dt>원가</dt>
                <dd>{formatPrice(book.price)}</dd>
              </PriceRow>
              {onSale && (
                <PriceRow $bold>
                  <dt>할인가</dt>
                  <dd>{formatPrice(book.sale_price)}</dd>
                </PriceRow>
              )}
            </PriceTable>
            {purchaseButton('lg')}
          </DetailSide>
        </Detail>
      ) : (
        <Row>
          {thumbnail(48, 68, <ListHeartIcon filled={wished} />, 0)}
          <RowInfo>
            <strong>{book.title}</strong>
            <span>{authors}</span>
          </RowInfo>
          <RowPrice $empty={!hasPrice(book.price)}>{formatPrice(onSale ? book.sale_price : book.price)}</RowPrice>
          <Buttons>
            {purchaseButton('md')}
            {detailToggle}
          </Buttons>
        </Row>
      )}
    </Item>
  );
}

export default memo(BookItem);
