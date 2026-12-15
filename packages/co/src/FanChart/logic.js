import halfCircle from './assets/halfCircle.svg';
import halfCircleGreen from './assets/halfCircleGreen.svg';

export const THEME_CONFIG = {
  cyan: {
    halfCircle,
    gaugeGradientStart: 'rgba(49, 242, 239, 0.2)',
    gaugeGradientEnd: '#31f2ef',
    gaugeTrack: 'rgba(52, 211, 210, 0)',
    gaugeTextureFilter: undefined,
  },
  green: {
    halfCircle: halfCircleGreen,
    gaugeGradientStart: 'rgba(4, 248, 109, 0.2)',
    gaugeGradientEnd: '#04f86d',
    gaugeTrack: 'rgba(4, 248, 109, 0)',
    gaugeTextureFilter: 'hue-rotate(96deg) saturate(0.95)',
  },
};

export function resolveTheme(theme = 'cyan') {
  return THEME_CONFIG[theme] ? theme : 'cyan';
}
