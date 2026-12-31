import styled from 'styled-components';

export type PageKey = 'search' | 'wishlist';

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: 'search', label: '도서 검색' },
  { key: 'wishlist', label: '내가 찜한 책' },
];

const Bar = styled.header`
  position: relative;
  display: flex;
  align-items: center;
  height: 80px;
  padding: 0 160px;
  background: ${({ theme }) => theme.colors.white};

  @media (max-width: 1280px) { padding: 0 24px; }
`;

const Logo = styled.h1`
  ${({ theme }) => theme.typography.title1}
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Nav = styled.nav`
  position: absolute;
  left: 40%;
  display: flex;
  gap: 56px;

  @media (max-width: 1280px) { left: auto; right: 24px; }
`;

const NavButton = styled.button<{ $active: boolean }>`
  padding-bottom: 3px;
  ${({ theme }) => theme.typography.body1}
  color: ${({ theme }) => theme.colors.textPrimary};
  border-bottom: 1px solid ${({ $active, theme }) => ($active ? theme.colors.primary : 'transparent')};
`;

interface Props {
  current: PageKey;
  onNavigate: (page: PageKey) => void;
}

export default function Header({ current, onNavigate }: Props) {
  return (
    <Bar>
      <Logo>CERTICOS BOOKS</Logo>
      <Nav>
        {NAV_ITEMS.map(({ key, label }) => (
          <NavButton
            key={key}
            $active={current === key}
            aria-current={current === key ? 'page' : undefined}
            onClick={() => onNavigate(key)}
          >
            {label}
          </NavButton>
        ))}
      </Nav>
    </Bar>
  );
}
