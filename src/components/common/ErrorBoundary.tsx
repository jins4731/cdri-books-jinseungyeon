import { Component, type ErrorInfo, type ReactNode } from 'react';

// 에러 경계는 함수 컴포넌트로 구현할 수 없어 클래스로 작성

interface FallbackProps {
  error: Error;
  resetError: () => void;
}

interface Props {
  fallback: (props: FallbackProps) => ReactNode;
  onReset?: () => void;
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  resetError = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;
    if (error) return this.props.fallback({ error, resetError: this.resetError });
    return this.props.children;
  }
}
