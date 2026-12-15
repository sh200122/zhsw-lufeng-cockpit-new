import React from 'react';
import classNames from 'classnames';
import scCircle from '../assets/SCCircle.png';
import MapPointNameLabel from './MapPointNameLabel';
import './MapMarker.less';

const TYPE_STYLE = {
  water_plant: 'water-plant',
  pump_station: 'pump-station',
  monitor: 'monitor',
  alarm: 'alarm',
};

const LABEL_VARIANT = {
  water_plant: 'water_plant',
  pump_station: 'pump_station',
  monitor: 'pressure',
  alarm: 'alarm',
};

export function FacilityPopup(props) {
  const { title, list = [], onClose } = props;

  return (
    <div className="se-cs-map-popup">
      <div className="se-cs-map-popup__header">
        <span>{title}</span>
        {onClose ? (
          <button type="button" className="se-cs-map-popup__close" onClick={onClose}>
            ×
          </button>
        ) : null}
      </div>
      {list.length > 0 ? (
        <div className="se-cs-map-popup__body">
          {list.map((item, index) => (
            <div key={index} className="se-cs-map-popup__row">
              <span className="se-cs-map-popup__label">{item.label}</span>
              <span className="se-cs-map-popup__value">
                {item.value}
                {item.unit ? <em>{item.unit}</em> : null}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

const RIPPLE_WAVES = [0, 1, 2];

export function RippleDom() {
  return (
    <div className="se-cs-map-ripple">
      {RIPPLE_WAVES.map((index) => (
        <img
          key={index}
          className="se-cs-map-ripple__wave"
          src={scCircle}
          alt=""
          style={{ animationDelay: `${index}s` }}
        />
      ))}
    </div>
  );
}

export default function MapMarker(props) {
  const {
    title,
    type = 'water_plant',
    active,
    hovered,
    showRipple,
    list,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onClose,
  } = props;

  const showPopup = active || hovered;

  return (
    <div
      className={classNames('se-cs-map-marker', TYPE_STYLE[type], {
        'se-cs-map-marker--active': active,
        'se-cs-map-marker--hover': hovered,
      })}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {showRipple ? <RippleDom /> : null}
      <MapPointNameLabel
        className="se-cs-map-marker__label"
        title={title}
        variant={LABEL_VARIANT[type] || 'water_plant'}
      />
      <div className="se-cs-map-marker__icon" />
      {showPopup ? (
        <FacilityPopup
          title={title}
          list={list?.length ? list : [{ label: '设施', value: title }]}
          onClose={onClose}
        />
      ) : null}
    </div>
  );
}
