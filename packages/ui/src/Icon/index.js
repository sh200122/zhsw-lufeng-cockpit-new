import React, { forwardRef } from 'react';
import classNames from 'classnames';
import iconMap, { registerIcons } from './iconMap';
import './style';

const prefixCls = 'ui-icon';

const svgBaseProps = {
  'aria-hidden': 'true',
  focusable: 'false',
};

const Icon = forwardRef((props, ref) => {
  const {
    className,
    component: Component,
    viewBox,
    spin,
    rotate,
    tabIndex,
    onClick,
    children,
    icon,
    src,
    width,
    height,
    style,
    ...restProps
  } = props;

  const classString = classNames(
    prefixCls,
    {
      [`${prefixCls}-${icon}`]: !!icon,
      [`${prefixCls}-spin`]: !!spin,
    },
    className,
  );

  const transformStyle = rotate
    ? {
        msTransform: `rotate(${rotate}deg)`,
        transform: `rotate(${rotate}deg)`,
      }
    : undefined;

  const innerStyle = transformStyle ? { ...transformStyle, ...style } : style;

  const iconTabIndex = tabIndex === undefined && onClick ? -1 : tabIndex;

  const renderInnerNode = () => {
    if (Component) {
      return (
        <Component
          {...svgBaseProps}
          className={classNames({ [`${prefixCls}-spin`]: !!spin })}
          style={innerStyle}
          viewBox={viewBox}
        >
          {children}
        </Component>
      );
    }

    if (children) {
      return (
        <svg
          {...svgBaseProps}
          className={classNames({ [`${prefixCls}-spin`]: !!spin })}
          style={innerStyle}
          viewBox={viewBox || '0 0 1024 1024'}
        >
          {children}
        </svg>
      );
    }

    const imageSrc = src || (icon ? iconMap[icon] : null);
    if (imageSrc) {
      return (
        <img
          className={classNames(`${prefixCls}-img`, { [`${prefixCls}-spin`]: !!spin })}
          src={imageSrc}
          alt={icon || ''}
          width={width}
          height={height}
          style={innerStyle}
        />
      );
    }

    return null;
  };

  return (
    <span
      role="img"
      aria-label={icon}
      ref={ref}
      tabIndex={iconTabIndex}
      onClick={onClick}
      className={classString}
      {...restProps}
    >
      {renderInnerNode()}
    </span>
  );
});

Icon.displayName = 'Icon';

export { registerIcons };
export default Icon;
