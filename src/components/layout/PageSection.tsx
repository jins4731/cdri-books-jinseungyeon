import type { ReactNode } from 'react';
import styled from 'styled-components';

const Main = styled.main`
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin: 80px auto 0;
  padding-bottom: 80px;

  @media (max-width: 1008px) { margin-left: 24px; margin-right: 24px; }
`;

const Title = styled.h2`
  margin-bottom: 16px;
  ${({ theme }) => theme.typography.title2}
  color: ${({ theme }) => theme.colors.textTitle};
`;

export default function PageSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Main>
      <Title>{title}</Title>
      {children}
    </Main>
  );
}
