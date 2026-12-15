import React, { forwardRef } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-button';

const Button = forwardRef((props, ref) => {
  const {
    children,
    label,
    className,
    style,
    onClick,
    ...restProps
  } = props;

  const content = label ?? children;

  return (
    <button
      ref={ref}
      type="button"
      className={classNames(prefixCls, className)}
      style={style}
      onClick={onClick}
      {...restProps}
    >
      <span className={`${prefixCls}-text`}>{content}</span>
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
