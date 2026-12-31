import styled from 'styled-components';
import { ApiError } from '../../api/client';
import Button from './Button';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 80px 0;
  color: ${({ theme }) => theme.colors.red};
`;

interface Props {
  error: Error;
  onRetry?: () => void;
}

export default function ErrorMessage({ error, onRetry }: Props) {
  const message =
    error instanceof ApiError && error.status === 401
      ? 'API 키가 올바르지 않습니다. .env 설정을 확인해 주세요.'
      : error.message;

  return (
    <Wrapper role="alert">
      <p>{message}</p>
      {onRetry && (
        <Button $variant="secondary" $size="sm" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </Wrapper>
  );
}
