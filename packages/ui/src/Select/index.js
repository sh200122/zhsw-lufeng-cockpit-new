import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-select';

const Select = forwardRef((props, ref) => {
  const {
    label,
    placeholder = '请选择',
    items = [],
    value,
    defaultValue,
    open,
    defaultOpen = false,
    width = 312,
    dropdownMaxHeight = 200,
    className,
    style,
    onChange,
    onOpenChange,
    ...restProps
  } = props;

  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [innerValue, setInnerValue] = useState(defaultValue);
  const rootRef = useRef(null);

  const mergedOpen = open ?? innerOpen;
  const mergedValue = value ?? innerValue;

  const selectedItem = useMemo(() => {
    if (!items.length) {
      return null;
    }
    return items.find((item) => item.key === mergedValue) || null;
  }, [items, mergedValue]);

  const displayText = selectedItem?.label ?? placeholder;
  const isPlaceholder = !selectedItem;

  const setOpen = (nextOpen) => {
    if (open === undefined) {
      setInnerOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

  const handleTriggerClick = () => {
    if (items.length) {
      setOpen(!mergedOpen);
    }
  };

  const handleOptionClick = (item, event) => {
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
        [`${prefixCls}-with-label`]: label != null && label !== '',
        [`${prefixCls}-open`]: mergedOpen,
      })}
      style={style}
      {...restProps}
    >
      {label != null && label !== '' && (
        <span className={`${prefixCls}-label`}>{label}</span>
      )}
      <div
        className={`${prefixCls}-control`}
        style={width !== undefined ? { width } : undefined}
      >
        <button
          type="button"
          className={`${prefixCls}-trigger`}
          onClick={handleTriggerClick}
          aria-haspopup="listbox"
          aria-expanded={mergedOpen}
        >
          <span
            className={classNames(`${prefixCls}-value`, {
              [`${prefixCls}-placeholder`]: isPlaceholder,
            })}
          >
            {displayText}
          </span>
          <span className={`${prefixCls}-arrow`} aria-hidden />
        </button>
        {mergedOpen && items.length > 0 && (
          <div
            className={`${prefixCls}-dropdown`}
            role="listbox"
            style={{ maxHeight: dropdownMaxHeight }}
          >
            {items.map((item) => {
              const active = item.key === mergedValue;

              return (
                <div
                  key={item.key}
                  role="option"
                  aria-selected={active}
                  className={classNames(`${prefixCls}-option`, {
                    [`${prefixCls}-option-active`]: active,
                  })}
                  onClick={(event) => handleOptionClick(item, event)}
                >
                  {item.label}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
