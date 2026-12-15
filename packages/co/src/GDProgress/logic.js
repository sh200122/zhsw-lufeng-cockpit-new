import badgeBlue from './assets/badgeBlue.svg';
import badgeOrange from './assets/badgeOrange.svg';
import badgeRed from './assets/badgeRed.svg';
import badgeYellow from './assets/badgeYellow.svg';

export const RANK_THEME_CONFIG = {
  red: {
    badge: badgeRed,
    color: '#FF4040',
    gradient: 'linear-gradient(90deg, rgba(255, 64, 64, 0) 0%, #FF4040 100%)',
  },
  orange: {
    badge: badgeOrange,
    color: '#FF9A2E',
    gradient: 'linear-gradient(90deg, rgba(255, 154, 46, 0) 0%, #FF9A2E 100%)',
  },
  yellow: {
    badge: badgeYellow,
    color: '#FFD83B',
    gradient: 'linear-gradient(90deg, rgba(255, 216, 59, 0) 0%, #FFD83B 100%)',
  },
  blue: {
    badge: badgeBlue,
    color: '#2E9AFF',
    gradient: 'linear-gradient(90deg, rgba(46, 154, 255, 0) 0%, #2E9AFF 100%)',
  },
};

export function getRankTheme(rank) {
  const numericRank = Number(rank);
  if (numericRank === 1) {
    return 'red';
  }
  if (numericRank === 2) {
    return 'orange';
  }
  if (numericRank === 3) {
    return 'yellow';
  }
  return 'blue';
}

export function getBarPercent(value, maxValue) {
  const safeMax = maxValue > 0 ? maxValue : 1;
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return 0;
  }
  return Math.min(100, (numeric / safeMax) * 100);
}
