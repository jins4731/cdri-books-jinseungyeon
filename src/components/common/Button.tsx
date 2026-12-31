import styled, { css } from 'styled-components';

type Variant = 'primary' | 'secondary' | 'outline';
type Size = 'sm' | 'block' | 'md' | 'lg';

const variants = {
  primary: css`
    color: ${({ theme }) => theme.colors.white};
    background: ${({ theme }) => theme.colors.primary};
  `,
  secondary: css`
    color: ${({ theme }) => theme.colors.textSecondary};
    background: ${({ theme }) => theme.colors.lightGray};
  `,
  outline: css`
    color: ${({ theme }) => theme.colors.textSubtitle};
    background: ${({ theme }) => theme.colors.white};
    border: 1px solid ${({ theme }) => theme.colors.textSubtitle};
  `,
};

const sizes = {
  sm: css`height: 35px; padding: 0 10px; ${({ theme }) => theme.typography.body2}`,
  block: css`width: 100%; height: 36px; font-size: 14px; font-weight: 500; line-height: 22px;`,
  md: css`width: 115px; height: 48px; ${({ theme }) => theme.typography.caption}`,
  lg: css`width: 240px; height: 48px; ${({ theme }) => theme.typography.caption}`,
};

const Button = styled.button<{ $variant?: Variant; $size?: Size }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex-shrink: 0;
  border-radius: 8px;
  white-space: nowrap;
  text-decoration: none;
  ${({ $variant = 'primary' }) => variants[$variant]}
  ${({ $size = 'md' }) => sizes[$size]}

  &:hover { filter: brightness(0.96); }
`;

export default Button;
