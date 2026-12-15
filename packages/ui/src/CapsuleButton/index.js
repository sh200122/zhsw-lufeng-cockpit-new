import React, { forwardRef } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-capsule-button';

const CapsuleButton = forwardRef((props, ref) => {
  const {
    children,
    label,
    className,
    style,
    width,
    height = 36,
    onClick,
    ...restProps
  } = props;

  const content = label ?? children;

  return (
    <div
      ref={ref}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={classNames(prefixCls, className)}
      style={{
        ...(width !== undefined ? { width } : {}),
        height,
        ...style,
      }}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onClick(event);
              }
            }
          : undefined
      }
      {...restProps}
    >
      <span className={`${prefixCls}-bg`} aria-hidden />
      <span className={`${prefixCls}-text`}>{content}</span>
    </div>
  );
});

CapsuleButton.displayName = 'CapsuleButton';

export default CapsuleButton;
