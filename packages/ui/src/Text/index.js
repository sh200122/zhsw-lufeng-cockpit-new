import React, { forwardRef } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-text';

const Text = forwardRef((props, ref) => {
  const { text, children, className, style, ...restProps } = props;
  const content = text ?? children;

  return (
    <span
      ref={ref}
      className={classNames(prefixCls, className)}
      style={style}
      {...restProps}
    >
      {content}
    </span>
  );
});

Text.displayName = 'Text';

export default Text;
