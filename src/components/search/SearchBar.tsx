import { useCallback, useRef, useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { useOutsideClick } from '../../hooks/useOutsideClick';
import { CloseIcon, SearchIcon } from '../common/Icons';

const Wrapper = styled.div`
  position: relative;
  width: 480px;
  height: 50px;
  flex-shrink: 1;
`;

const Box = styled.div<{ $open: boolean }>`
  position: absolute;
  inset: 0 0 auto 0;
  z-index: 10;
  background: ${({ theme }) => theme.colors.lightGray};
  border-radius: ${({ $open }) => ($open ? '24px' : '100px')};
`;

const Form = styled.form`
  display: flex;
  align-items: center;
  gap: 11px;
  height: 50px;
  padding: 10px;
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  outline: none;
  color: ${({ theme }) => theme.colors.black};
  ${({ theme }) => theme.typography.caption}

  &::placeholder { color: ${({ theme }) => theme.colors.textSubtitle}; }
  &::-webkit-search-cancel-button { display: none; }
`;

const HistoryList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 14px 25px 25px 51px;
`;

const HistoryItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 24px;
  color: ${({ theme }) => theme.colors.textSubtitle};
  ${({ theme }) => theme.typography.caption}

  > button:first-child {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: left;
    color: inherit;
  }
  > button:last-child { line-height: 0; }
`;

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSearch: (keyword: string) => void;
  history: string[];
  onRemoveHistory: (keyword: string) => void;
}

export default function SearchBar({ value, onChange, onSearch, history, onRemoveHistory }: Props) {
  const [isFocused, setIsFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isOpen = isFocused && history.length > 0;

  const close = useCallback(() => setIsFocused(false), []);
  useOutsideClick(wrapperRef, close, isFocused);

  function submit(keyword: string) {
    const trimmed = keyword.trim();
    if (!trimmed) return;
    onChange(trimmed);
    onSearch(trimmed);
    setIsFocused(false);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    submit(value);
  }

  return (
    <Wrapper ref={wrapperRef}>
      <Box $open={isOpen}>
        <Form onSubmit={handleSubmit} role="search">
          <SearchIcon />
          <Input
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={(e) => e.key === 'Escape' && setIsFocused(false)}
            placeholder="검색어를 입력하세요"
            aria-label="도서 검색어"
          />
        </Form>

        {isOpen && (
          <HistoryList aria-label="최근 검색어">
            {history.map((keyword) => (
              <HistoryItem key={keyword}>
                <button type="button" onClick={() => submit(keyword)}>
                  {keyword}
                </button>
                <button type="button" aria-label={`${keyword} 검색 기록 삭제`} onClick={() => onRemoveHistory(keyword)}>
                  <CloseIcon />
                </button>
              </HistoryItem>
            ))}
          </HistoryList>
        )}
      </Box>
    </Wrapper>
  );
}
