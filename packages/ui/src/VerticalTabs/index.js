import React from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-vertical-tabs';

export default function VerticalTabs(props) {
  const {
    items = [],
    value,
    defaultValue,
    onChange,
    className,
    style,
    ...restProps
  } = props;

  const [innerValue, setInnerValue] = React.useState(defaultValue);
  const mergedValue = value ?? innerValue;

  const handleClick = (item) => {
    if (value === undefined) {
      setInnerValue(item.key);
    }
    onChange?.(item.key, item);
  };

  return (
    <div
      className={classNames(prefixCls, className)}
      style={style}
      role="tablist"
      aria-orientation="vertical"
      {...restProps}
    >
      {items.map((item) => {
        const active = mergedValue === item.key;

        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={classNames(`${prefixCls}-item`, {
              [`${prefixCls}-item-active`]: active,
            })}
            onClick={() => handleClick(item)}
          >
            <span className={`${prefixCls}-text`}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
