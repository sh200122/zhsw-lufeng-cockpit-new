import React, { forwardRef } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-input';

const Input = forwardRef((props, ref) => {
  const {
    label,
    placeholder,
    value,
    defaultValue,
    width = 312,
    className,
    style,
    inputClassName,
    onChange,
    ...restProps
  } = props;

  return (
    <div
      className={classNames(prefixCls, className, {
        [`${prefixCls}-with-label`]: label != null && label !== '',
      })}
      style={style}
    >
      {label != null && label !== '' && (
        <span className={`${prefixCls}-label`}>{label}</span>
      )}
      <div
        className={`${prefixCls}-control`}
        style={width !== undefined ? { width } : undefined}
      >
        <input
          ref={ref}
          type="text"
          className={classNames(`${prefixCls}-field`, inputClassName)}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          {...restProps}
        />
      </div>
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
