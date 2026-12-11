// Apply after the color theme. Keep Fluent metrics and weights intact.
import type { Theme } from '@fluentui/react-components';
export const flameTypography: Pick<Theme, 'fontFamilyBase' | 'fontFamilyNumeric' | 'fontFamilyMonospace'> = {
  fontFamilyBase: 'Inter, "Segoe UI", Arial, sans-serif',
  fontFamilyNumeric: 'Inter, "Segoe UI", Arial, sans-serif',
  fontFamilyMonospace: '"Space Mono", Consolas, monospace',
};
export function withFlameTypography(theme: Theme): Theme {
  return { ...theme, ...flameTypography };
}
// Editorial display styles are separate CSS classes, not global Fluent overrides.
