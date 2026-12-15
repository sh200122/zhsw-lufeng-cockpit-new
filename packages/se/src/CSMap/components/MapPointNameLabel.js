import React from 'react';
import classNames from 'classnames';
import { buildAccentStyle, resolveAccentColor } from '../utils/labelAccent';
import './MapPointNameLabel.less';

/**
 * 地图点位名称标签（Figma 1073:3598 及同系列变体）
 * 边框/发光色优先跟随图层 styleOption.color（accentColor）
 */
const VARIANT_CLASS = {
  water_plant: 'water-plant',
  pump_station: 'pump-station',
  pressure: 'pressure',
  alarm: 'alarm',
  mainControl: 'main-control',
};

function renderPressureBlock(props) {
  const {
    pressure,
    unit = 'MPa',
    pressurePrefix = '实时压力：',
    variant = 'water_plant',
    accentColor,
    showPressure = false,
  } = props;

  if (!showPressure && (pressure == null || pressure === '')) {
    return null;
  }

  const displayPressure = pressure == null || pressure === '' ? '-' : pressure;
  const resolvedAccent = resolveAccentColor(accentColor, variant);

  return (
    <div
      className={classNames(
        'se-cs-map-point-pressure-label',
        VARIANT_CLASS[variant] || VARIANT_CLASS.water_plant,
        { 'se-cs-map-point-pressure-label--placeholder': displayPressure === '-' },
      )}
      style={buildAccentStyle(resolvedAccent)}
    >
      <span className="se-cs-map-point-pressure-label__prefix">{pressurePrefix}</span>
      <span className="se-cs-map-point-pressure-label__value">{displayPressure}</span>
      {unit ? <span className="se-cs-map-point-pressure-label__unit">{unit}</span> : null}
    </div>
  );
}

export default function MapPointNameLabel(props) {
  const {
    title,
    variant = 'water_plant',
    accentColor,
    className,
    pressure,
    unit = 'MPa',
    pressurePrefix = '实时压力：',
    showPressure = false,
  } = props;

  const resolvedAccent = resolveAccentColor(accentColor, variant);
  const accentStyle = buildAccentStyle(resolvedAccent);
  const hasTitle = title != null && title !== '';
  const pressureBlock = renderPressureBlock({
    pressure,
    unit,
    pressurePrefix,
    variant,
    accentColor,
    showPressure,
  });

  if (!hasTitle && !pressureBlock) {
    return null;
  }

  if (!pressureBlock) {
    return (
      <div
        className={classNames(
          'se-cs-map-point-name-label',
          VARIANT_CLASS[variant] || VARIANT_CLASS.water_plant,
          className,
        )}
        style={accentStyle}
      >
        <span className="se-cs-map-point-name-label__text">{title}</span>
      </div>
    );
  }

  return (
    <div className={classNames('se-cs-map-point-label-group', className)} style={accentStyle}>
      {hasTitle ? (
        <div
          className={classNames(
            'se-cs-map-point-name-label',
            'se-cs-map-point-name-label--with-pressure',
            VARIANT_CLASS[variant] || VARIANT_CLASS.water_plant,
          )}
        >
          <span className="se-cs-map-point-name-label__text">{title}</span>
        </div>
      ) : null}
      {pressureBlock}
    </div>
  );
}
