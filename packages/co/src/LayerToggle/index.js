import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import iconPlant from './assets/iconPlant.svg';
import iconPump from './assets/iconPump.svg';
import iconPumpBlue from './assets/iconPumpBlue.svg';
import iconPressure from './assets/yljcd.png';
import iconFlowStation from './assets/lljcd.png';
import iconWaterQuality from './assets/szjcd.png';
import iconNetwork from './assets/iconNetwork.svg';
import itemBg from './assets/itemBg.svg';
import itemBgInactive from './assets/itemBgInactive.svg';
import itemGlow from './assets/itemGlow.svg';
import itemBottomGlow from './assets/itemBottomGlow.png';
import headerDecoLeft from './assets/headerDecoLeft.svg';
import headerDecoRight from './assets/headerDecoRight.svg';
import dividerActive from './assets/dividerActive.svg';
import dividerInactive from './assets/dividerInactive.svg';
import './index.less';

const prefix = 'co-layer-toggle';

const DEFAULT_ICON_MAP = {
  plant: iconPlant,
  pump: iconPump,
  pumpBlue: iconPumpBlue,
  pipe: null,
  pressure: iconPressure,
  flowStation: iconFlowStation,
  waterQuality: iconWaterQuality,
  network: iconNetwork,
};

function resolvePipeStyle(iconColor) {
  if (!iconColor) {
    return undefined;
  }

  return {
    background: iconColor,
    boxShadow: `0 0 6px ${iconColor}cc`,
  };
}

function LayerToggleItem(props) {
  const {
    label,
    active = false,
    icon,
    iconType,
    iconColor,
    onClick,
    className,
    style,
  } = props;

  const iconSrc = icon || (iconType ? DEFAULT_ICON_MAP[iconType] : null);

  return (
    <button
      type="button"
      className={classNames(
        `${prefix}-item`,
        { [`${prefix}-item-active`]: active },
        className,
      )}
      style={style}
      onClick={onClick}
      aria-pressed={active}
    >
      <Image
        src={active ? itemBg : itemBgInactive}
        wrapperClassName={`${prefix}-item-bg`}
        width={168}
        height={35}
        alt=""
      />
      {active && (
        <>
          <Image
            src={itemGlow}
            wrapperClassName={`${prefix}-item-glow`}
            width={170}
            height={69}
            alt=""
          />
          <Image
            src={itemBottomGlow}
            wrapperClassName={`${prefix}-item-bottom-glow`}
            width={142}
            height={1}
            alt=""
          />
        </>
      )}
      <span className={`${prefix}-item-main`}>
        <span className={`${prefix}-item-icon`}>
          {iconType === 'pipe' ? (
            <span
              className={`${prefix}-item-pipe`}
              style={resolvePipeStyle(iconColor)}
              aria-hidden
            />
          ) : iconSrc ? (
            <Image src={iconSrc} width={16} height={16} alt="" />
          ) : null}
        </span>
        <Image
          src={active ? dividerActive : dividerInactive}
          wrapperClassName={`${prefix}-item-divider`}
          width={14}
          height={1}
          alt=""
        />
        {label != null && label !== '' && (
          <Text text={label} className={`${prefix}-item-label`} />
        )}
      </span>
    </button>
  );
}

export default function LayerToggle(props) {
  const {
    title = '图层选择',
    items = [],
    value,
    onChange,
    className,
    style,
    ...otherProps
  } = props;

  const activeKeys = Array.isArray(value)
    ? value
    : value != null
      ? [value]
      : items.filter((item) => item.active).map((item) => item.key);

  const handleItemClick = (item) => {
    if (!onChange) {
      return;
    }
    const next = activeKeys.includes(item.key)
      ? activeKeys.filter((key) => key !== item.key)
      : [...activeKeys, item.key];
    onChange(next, item);
  };

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <span className={`${prefix}-surface`} aria-hidden />
      <div className={`${prefix}-header`}>
        <Image
          src={headerDecoLeft}
          wrapperClassName={`${prefix}-header-deco-left`}
          width={131}
          height={31}
          alt=""
        />
        <Image
          src={headerDecoRight}
          wrapperClassName={`${prefix}-header-deco-right`}
          width={81}
          height={4}
          alt=""
        />
        <span className={`${prefix}-header-line`} aria-hidden />
        {title != null && title !== '' && (
          <Text text={title} className={`${prefix}-title`} />
        )}
      </div>
      <div className={`${prefix}-list`}>
        {items.map((item) => (
          <LayerToggleItem
            key={item.key}
            label={item.label}
            icon={item.icon}
            iconType={item.iconType}
            iconColor={item.iconColor}
            active={activeKeys.includes(item.key)}
            onClick={() => handleItemClick(item)}
          />
        ))}
      </div>
    </div>
  );
}

export { LayerToggleItem };
