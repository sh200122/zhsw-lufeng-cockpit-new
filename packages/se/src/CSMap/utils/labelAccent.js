export const VARIANT_ACCENT_FALLBACK = {
  water_plant: '#42d9ff',
  pump_station: '#00b9fe',
  pressure: '#df96ff',
  alarm: '#fda839',
  mainControl: '#64FF9D',
};

export function buildAccentStyle(accentColor) {
  if (!accentColor) {
    return undefined;
  }

  return {
    '--se-cs-map-label-accent': accentColor,
    '--se-cs-map-label-value-gradient': `linear-gradient(-0.187deg, ${accentColor} 0.67%, #ffffff 82.08%)`,
  };
}

export function resolveAccentColor(accentColor, variant = 'water_plant') {
  return accentColor || VARIANT_ACCENT_FALLBACK[variant] || VARIANT_ACCENT_FALLBACK.water_plant;
}
