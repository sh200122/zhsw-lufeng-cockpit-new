import React from 'react';
import classNames from 'classnames';
import './index.less';

const prefix = 'co-wrap';

export default function Wrap(props) {
  const { children, className, placement = 'left', style, ...otherProps } = props;

  return (
    <div
      className={classNames(prefix, `${prefix}-${placement}`, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-mask`} aria-hidden />
      <div className={`${prefix}-edge`} aria-hidden />
      <div className={`${prefix}-content`}>{children}</div>
    </div>
  );
}
