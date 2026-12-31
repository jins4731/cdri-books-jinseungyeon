import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { Suspense, type ReactNode } from 'react';
import ErrorBoundary from './ErrorBoundary';
import ErrorMessage from './ErrorMessage';
import Spinner from './Spinner';

// 다시 시도 시 실패한 쿼리의 에러 상태도 초기화해야 재요청됨

interface Props {
  children: ReactNode;
  loadingFallback?: ReactNode;
}

export default function AsyncBoundary({ children, loadingFallback = <Spinner /> }: Props) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          fallback={({ error, resetError }) => <ErrorMessage error={error} onRetry={resetError} />}
        >
          <Suspense fallback={loadingFallback}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
