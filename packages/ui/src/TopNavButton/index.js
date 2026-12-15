import React, { forwardRef } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-top-nav-button';

const TopNavButton = forwardRef((props, ref) => {
  const {
    children,
    label,
    active = false,
    className,
    style,
    width = 135,
    height = 42,
    onClick,
    ...restProps
  } = props;

  const content = label ?? children;

  return (
    <div
      ref={ref}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={classNames(
        prefixCls,
        {
          [`${prefixCls}-active`]: active,
        },
        className,
      )}
      style={{
        width,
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
      <span className={`${prefixCls}-text`}>{content}</span>
    </div>
  );
});

TopNavButton.displayName = 'TopNavButton';

export default TopNavButton;
