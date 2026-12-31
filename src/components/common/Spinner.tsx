import styled, { keyframes } from 'styled-components';

const spin = keyframes`to { transform: rotate(360deg); }`;

const Spinner = styled.div`
  width: 32px;
  height: 32px;
  margin: 40px auto;
  border: 3px solid ${({ theme }) => theme.colors.lightGray};
  border-top-color: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export default Spinner;
