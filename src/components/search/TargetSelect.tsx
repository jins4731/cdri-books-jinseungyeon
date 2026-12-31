import { useCallback, useRef, useState } from 'react';
import styled from 'styled-components';
import { useOutsideClick } from '../../hooks/useOutsideClick';
import type { SearchTarget } from '../../types/book';
import { SelectChevronIcon } from '../common/Icons';

const TARGET_OPTIONS: { value: SearchTarget; label: string }[] = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
];

const Wrapper = styled.div`
  position: relative;
  width: 100px;
  flex-shrink: 0;
`;

const Trigger = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 36px;
  padding: 0 4px 0 8px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.divider};
  color: ${({ theme }) => theme.colors.textPrimary};
  ${({ theme }) => theme.typography.body2Bold}
`;

const Options = styled.ul`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 1;
  width: 100%;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.25);
`;

const Option = styled.li`
  button {
    width: 100%;
    height: 30px;
    padding: 0 8px;
    text-align: left;
    color: ${({ theme }) => theme.colors.textSubtitle};
    font-size: 14px;
    font-weight: 500;
    line-height: 22px;
  }
  button:hover { color: ${({ theme }) => theme.colors.textPrimary}; }
`;

interface Props {
  value: SearchTarget;
  onChange: (value: SearchTarget) => void;
}

export default function TargetSelect({ value, onChange }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setIsOpen(false), []);
  useOutsideClick(ref, close, isOpen);

  const selected = TARGET_OPTIONS.find((o) => o.value === value)!;

  return (
    <Wrapper ref={ref}>
      <Trigger
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="검색 조건"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {selected.label}
        <SelectChevronIcon />
      </Trigger>
      {isOpen && (
        <Options role="listbox">
          {TARGET_OPTIONS.filter((o) => o.value !== value).map((option) => (
            <Option key={option.value} role="option" aria-selected={false}>
              <button
                type="button"
                onClick={() => {
                  onChange(option.value);
                  close();
                }}
              >
                {option.label}
              </button>
            </Option>
          ))}
        </Options>
      )}
    </Wrapper>
  );
}
