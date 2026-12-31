import styled from 'styled-components';
import type { SearchTarget } from '../../types/book';
import DetailSearch from './DetailSearch';
import SearchBar from './SearchBar';

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

interface Props {
  keyword: string;
  onKeywordChange: (value: string) => void;
  onSearch: (keyword: string) => void;
  onDetailSearch: (query: string, target: SearchTarget) => void;
  history: string[];
  onRemoveHistory: (keyword: string) => void;
  /** 값이 바뀌면 상세검색 조건이 초기화됨 */
  detailResetKey: number;
}

export default function SearchToolbar({
  keyword,
  onKeywordChange,
  onSearch,
  onDetailSearch,
  history,
  onRemoveHistory,
  detailResetKey,
}: Props) {
  return (
    <Wrapper>
      <SearchBar
        value={keyword}
        onChange={onKeywordChange}
        onSearch={onSearch}
        history={history}
        onRemoveHistory={onRemoveHistory}
      />
      <DetailSearch key={detailResetKey} onSearch={onDetailSearch} />
    </Wrapper>
  );
}
