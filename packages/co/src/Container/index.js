import React from 'react';
import { Icon, Image, Text } from '@vtx/ui';
import classNames from 'classnames';
import headerWaveMask from './assets/headerWaveMask.png';
import titleWaveMask from './assets/titleWaveMask.png';
import headerBg from './assets/headerBg.png';
import './index.less';

const prefix = 'co-container';

export default function Container(props) {
  const {
    title,
    icon = 'containerIcon',
    iconSrc,
    iconDom,
    extra,
    children,
    headerBgSrc,
    headerWaveMaskSrc,
    titleWaveMaskSrc,
    className,
    headerClassName,
    bodyClassName,
    style,
    ...otherProps
  } = props;

  const renderIcon = () => {
    if (iconDom) {
      return iconDom;
    }
    if (iconSrc) {
      return (
        <Icon
          src={iconSrc}
          width={48}
          height={48}
          className={`${prefix}-icon`}
        />
      );
    }
    if (icon) {
      return (
        <Icon icon={icon} width={48} height={48} className={`${prefix}-icon`} />
      );
    }
    return null;
  };

  const iconNode = renderIcon();
  const waveMask = headerWaveMaskSrc || headerWaveMask;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div className={classNames(`${prefix}-header`, headerClassName)}>
        <Image
          src={headerBgSrc || headerBg}
          wrapperClassName={`${prefix}-header-bg`}
          width={400}
          height={36}
          alt=""
        />
        <Image
          src={titleWaveMaskSrc || titleWaveMask}
          wrapperClassName={`${prefix}-title-wave`}
          width={166.667}
          height={20}
          alt=""
        />
        <div
          className={`${prefix}-header-wave`}
          style={{
            WebkitMaskImage: `url(${waveMask})`,
            maskImage: `url(${waveMask})`,
          }}
        />
        <div className={`${prefix}-header-main`}>
          <div className={`${prefix}-icon-wrap`}>
            {iconNode}
          </div>
          {title != null && title !== '' && (
            <Text text={title} className={`${prefix}-title`} />
          )}
        </div>
        {extra != null && extra !== false && (
          <div className={`${prefix}-extra`}>{extra}</div>
        )}
      </div>
      {children != null && (
        <div className={classNames(`${prefix}-body`, bodyClassName)}>
          {children}
        </div>
      )}
    </div>
  );
}
