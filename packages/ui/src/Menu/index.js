import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-menu';

const Menu = forwardRef((props, ref) => {
  const {
    items,
    value,
    defaultValue,
    label,
    children,
    showArrow = true,
    open,
    defaultOpen = false,
    className,
    style,
    width = 232,
    height = 54,
    dropdownWidth = 275,
    dropdownMaxHeight = 320,
    onChange,
    onOpenChange,
    onClick,
    ...restProps
  } = props;

  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [innerValue, setInnerValue] = useState(defaultValue);
  const rootRef = useRef(null);

  const mergedOpen = open ?? innerOpen;
  const mergedValue = value ?? innerValue;

  const selectedItem = useMemo(() => {
    if (!items?.length) {
      return null;
    }
    return items.find((item) => item.key === mergedValue) || items[0];
  }, [items, mergedValue]);

  const displayLabel = label ?? children ?? selectedItem?.label;

  const setOpen = (nextOpen) => {
    if (open === undefined) {
      setInnerOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

  const handleTriggerClick = (event) => {
    onClick?.(event);
    if (items?.length) {
      setOpen(!mergedOpen);
    }
  };

  const handleItemClick = (item, event) => {
    event.stopPropagation();
    if (value === undefined) {
      setInnerValue(item.key);
    }
    onChange?.(item.key, item);
    setOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    if (mergedOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [mergedOpen]);

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      }}
      className={classNames(prefixCls, className, {
        [`${prefixCls}-open`]: mergedOpen,
      })}
      style={{
        width,
        ...style,
      }}
      {...restProps}
    >
      <div
        role={items?.length || onClick ? 'button' : undefined}
        tabIndex={items?.length || onClick ? 0 : undefined}
        className={`${prefixCls}-trigger`}
        style={{ height }}
        onClick={handleTriggerClick}
        onKeyDown={
          items?.length || onClick
            ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleTriggerClick(event);
                }
              }
            : undefined
        }
      >
        <span className={`${prefixCls}-text`}>{displayLabel}</span>
        {showArrow ? <span className={`${prefixCls}-arrow`} /> : null}
      </div>
      {mergedOpen && items?.length ? (
        <div className={`${prefixCls}-dropdown`} style={{ width: dropdownWidth }}>
          <div
            className={`${prefixCls}-list`}
            style={{ maxHeight: dropdownMaxHeight }}
          >
            {items.map((item) => {
              const isActive = item.key === mergedValue;

              return (
                <div
                  key={item.key}
                  className={classNames(`${prefixCls}-item`, {
                    [`${prefixCls}-item-active`]: isActive,
                  })}
                  onClick={(event) => handleItemClick(item, event)}
                >
                  <span className={`${prefixCls}-item-text`}>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
});

Menu.displayName = 'Menu';

export default Menu;
