import React from 'react';
import { Icon, Image, NumberFlip, Text } from '@vtx/ui';
import classNames from 'classnames';
import pedestal from './assets/pedestal.png';
import './index.less';

const prefix = 'co-factor-cylinder';

function renderValueDigits(value) {
  const text = value === undefined || value === null ? '' : String(value);

  if (!text || Number.isNaN(Number(text))) {
    return (
      <div className={`${prefix}-digit`}>
        <NumberFlip value={value} />
      </div>
    );
  }

  return text.split('').map((char, index) => (
    <div key={`${char}-${index}`} className={`${prefix}-digit`}>
      {/\d/.test(char) ? (
        <NumberFlip value={Number(char)} />
      ) : (
        <span className={`${prefix}-digit-char`}>{char}</span>
      )}
    </div>
  ));
}

export default function FactorCylinder(props) {
  const {
    label,
    value,
    unit,
    theme,
    className,
    icon,
    iconSrc,
    iconDom,
    pedestalSrc,
    showIcon,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const hasLabel = label !== undefined && label !== null && label !== '';
  const hasIcon = !!(icon || iconSrc || iconDom);
  const shouldShowIcon = showIcon ?? hasIcon;

  const renderIcon = () => {
    if (iconDom) {
      return iconDom;
    }
    if (iconSrc) {
      return (
        <Icon
          src={iconSrc}
          width={40}
          height={40}
          className={`${prefix}-icon`}
        />
      );
    }
    if (icon) {
      return (
        <Icon icon={icon} width={40} height={40} className={`${prefix}-icon`} />
      );
    }
    return null;
  };

  const iconNode = renderIcon();

  return (
    <div
      className={classNames(prefix, theme, className)}
      style={style}
      {...otherProps}
    >
      {shouldShowIcon && iconNode && (
        <div className={`${prefix}-left`}>
          <Image
            src={pedestalSrc || pedestal}
            wrapperClassName={`${prefix}-pedestal`}
            width={64}
            height={35}
            alt=""
          />
          <div className={`${prefix}-icon-wrap`}>{iconNode}</div>
        </div>
      )}
      <div className={`${prefix}-content`}>
        {hasLabel && (
          <Text text={label} className={`${prefix}-label`} style={labelStyle} />
        )}
        <div className={`${prefix}-value`}>
          <div className={`${prefix}-num`}>{renderValueDigits(value)}</div>
          {unit && (
            <Text text={unit} className={`${prefix}-unit`} style={unitStyle} />
          )}
        </div>
      </div>
    </div>
  );
}
