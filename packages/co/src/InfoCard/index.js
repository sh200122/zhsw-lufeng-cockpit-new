import React from 'react';
import classNames from 'classnames';
import './index.less';

const prefix = 'co-info-card';

export default function InfoCard(props) {
  const {
    children,
    content,
    className,
    bodyClassName,
    frameSrc,
    bottomFrameSrc,
    style,
    ...otherProps
  } = props;

  const topFrameStyle = frameSrc
    ? { backgroundImage: `url(${frameSrc})` }
    : undefined;
  const bottomFrameStyle = bottomFrameSrc
    ? { backgroundImage: `url(${bottomFrameSrc})` }
    : undefined;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div
        className={`${prefix}-frame ${prefix}-frame-top`}
        style={topFrameStyle}
        aria-hidden
      />
      <div
        className={`${prefix}-frame ${prefix}-frame-bottom`}
        style={bottomFrameStyle}
        aria-hidden
      />
      <div className={classNames(`${prefix}-body`, bodyClassName)}>
        {children ?? content}
      </div>
    </div>
  );
}
