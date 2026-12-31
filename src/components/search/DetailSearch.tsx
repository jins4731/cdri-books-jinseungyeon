import { useCallback, useRef, useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { useOutsideClick } from '../../hooks/useOutsideClick';
import type { SearchTarget } from '../../types/book';
import Button from '../common/Button';
import { PopupCloseIcon } from '../common/Icons';
import TargetSelect from './TargetSelect';

const Wrapper = styled.div`
  position: relative;
  flex-shrink: 0;
`;

const Popover = styled.form`
  position: absolute;
  top: calc(100% + 15px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  width: 360px;
  padding: 36px 24px 24px;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 8px;
  box-shadow: 0 4px 14px 6px ${({ theme }) => theme.colors.shadow};
`;

const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  line-height: 0;
`;

const Row = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 9px;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.primary};
  outline: none;
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;

  &::placeholder { color: ${({ theme }) => theme.colors.textSubtitle}; }
`;

interface Props {
  onSearch: (query: string, target: SearchTarget) => void;
}

export default function DetailSearch({ onSearch }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [target, setTarget] = useState<SearchTarget>('title');
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  useOutsideClick(wrapperRef, close, isOpen);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearch(trimmed, target);
    setIsOpen(false);
  }

  return (
    <Wrapper ref={wrapperRef}>
      <Button
        type="button"
        $variant="outline"
        $size="sm"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        상세검색
      </Button>

      {isOpen && (
        <Popover onSubmit={handleSubmit} aria-label="상세검색">
          <CloseButton type="button" aria-label="닫기" onClick={close}>
            <PopupCloseIcon />
          </CloseButton>
          <Row>
            <TargetSelect value={target} onChange={setTarget} />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="검색어 입력"
              aria-label="상세 검색어"
              autoFocus
            />
          </Row>
          <Button type="submit" $size="block">
            검색하기
          </Button>
        </Popover>
      )}
    </Wrapper>
  );
}
