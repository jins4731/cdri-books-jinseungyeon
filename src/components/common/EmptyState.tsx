import styled from 'styled-components';
import iconBook from '../../assets/icons/icon-book.png';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding-top: 120px;
  color: ${({ theme }) => theme.colors.textSecondary};
  ${({ theme }) => theme.typography.caption}

  img { width: 80px; height: 80px; object-fit: cover; }
`;

export default function EmptyState({ message }: { message: string }) {
  return (
    <Wrapper>
      <img src={iconBook} alt="" />
      <p>{message}</p>
    </Wrapper>
  );
}
