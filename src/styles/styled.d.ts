import 'styled-components';
import type { AppTheme } from './theme';

// props.theme 에 AppTheme 타입 적용
declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
