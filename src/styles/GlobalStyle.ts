import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Noto Sans KR', system-ui, sans-serif;
    color: ${({ theme }) => theme.colors.textPrimary};
    background: ${({ theme }) => theme.colors.white};
  }
  button { font: inherit; cursor: pointer; border: none; background: none; }
  input, select { font: inherit; }
  ul { list-style: none; }
  img { display: block; }
`;
