import React, { forwardRef, useMemo, useState } from 'react';
import { ConfigProvider, DatePicker as AntDatePicker } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import classNames from 'classnames';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import arrowIcon from '../DatePicker/assets/arrow.svg';
import './style';

dayjs.locale('zh-cn');

const { RangePicker: AntRangePicker } = AntDatePicker;

const prefixCls = 'ui-date-range-picker';
const DEFAULT_FORMAT = 'YYYY-MM-DD';

const PICKER_DEFAULTS = {
  month: { format: 'YYYY-MM', width: 197 },
  year: { format: 'YYYY', width: 160 },
};

function getDefaultFormat(picker = 'date') {
  return PICKER_DEFAULTS[picker]?.format ?? DEFAULT_FORMAT;
}

function getDefaultWidth(picker = 'date') {
  return PICKER_DEFAULTS[picker]?.width ?? 280;
}

function toDayjs(value) {
  if (!value) {
    return null;
  }
  if (dayjs.isDayjs(value)) {
    return value;
  }
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
}

function toDayjsRange(value) {
  if (!Array.isArray(value)) {
    return null;
  }

  const [start, end] = value;
  const startDayjs = toDayjs(start);
  const endDayjs = toDayjs(end);

  if (!startDayjs && !endDayjs) {
    return null;
  }

  return [startDayjs, endDayjs];
}

function getDefaultRange(picker = 'date') {
  const now = dayjs();

  if (picker === 'month') {
    return [now.subtract(1, 'year').startOf('month'), now.startOf('month')];
  }

  if (picker === 'year') {
    return [now.subtract(2, 'year').startOf('year'), now.startOf('year')];
  }

  return [now.startOf('month'), now.startOf('day')];
}

function createDisableFutureDate(picker = 'date') {
  return (current) => {
    if (!current) {
      return false;
    }

    if (picker === 'month') {
      return current.startOf('month').isAfter(dayjs().startOf('month'));
    }

    if (picker === 'year') {
      return current.startOf('year').isAfter(dayjs().startOf('year'));
    }

    return current.startOf('day').isAfter(dayjs().startOf('day'));
  };
}

function isOutsideMaxMonths(current, from, maxMonths) {
  if (!current || !from || !maxMonths || maxMonths <= 0) {
    return false;
  }

  const monthDiff = Math.abs(
    current.startOf('month').diff(from.startOf('month'), 'month'),
  );

  return monthDiff >= maxMonths;
}

function combineDisabledDate(baseDisabledDate, maxMonths) {
  return (current, info = {}) => {
    if (baseDisabledDate?.(current, info)) {
      return true;
    }

    return isOutsideMaxMonths(current, info.from, maxMonths);
  };
}

const DateRangePicker = forwardRef((props, ref) => {
  const {
    label,
    value,
    defaultValue,
    variant = 'filled',
    width,
    format,
    picker,
    disableFuture = true,
    disabledDate,
    maxMonths,
    allowClear = false,
    className,
    style,
    onChange,
    ...restProps
  } = props;

  const isPlain = variant === 'plain';
  const mergedPicker = picker ?? (isPlain ? 'month' : 'date');
  const mergedFormat = format ?? getDefaultFormat(mergedPicker);
  const mergedWidth = width ?? (
    isPlain ? undefined : getDefaultWidth(mergedPicker)
  );

  const [innerValue, setInnerValue] = useState(() =>
    toDayjsRange(defaultValue) || getDefaultRange(mergedPicker),
  );

  const mergedValue = value !== undefined ? toDayjsRange(value) : innerValue;

  const mergedDisabledDate = useMemo(() => {
    const baseDisabledDate = disabledDate
      ?? (disableFuture ? createDisableFutureDate(mergedPicker) : undefined);

    if (!maxMonths) {
      return baseDisabledDate;
    }

    return combineDisabledDate(baseDisabledDate, maxMonths);
  }, [disabledDate, disableFuture, maxMonths, mergedPicker]);

  const handleChange = (nextValue) => {
    if (value === undefined) {
      setInnerValue(nextValue);
    }

    if (!nextValue || !nextValue[0] || !nextValue[1]) {
      onChange?.(null, null, null);
      return;
    }

    const [start, end] = nextValue;
    onChange?.(
      [start.toDate?.() ?? start, end.toDate?.() ?? end],
      [start, end],
      [start.format(mergedFormat), end.format(mergedFormat)],
    );
  };

  return (
    <div
      ref={ref}
      className={classNames(prefixCls, className, {
        [`${prefixCls}-with-label`]: label != null && label !== '',
        [`${prefixCls}-plain`]: isPlain,
        [`${prefixCls}-month`]: mergedPicker === 'month' && !isPlain,
        [`${prefixCls}-year`]: mergedPicker === 'year' && !isPlain,
      })}
      style={style}
    >
      {label != null && label !== '' && (
        <span className={`${prefixCls}-label`}>{label}</span>
      )}
      <ConfigProvider locale={zhCN}>
        <AntRangePicker
          className={`${prefixCls}-field`}
          popupClassName={`${prefixCls}-popup`}
          value={mergedValue}
          picker={mergedPicker}
          format={mergedFormat}
          allowClear={allowClear}
          variant="borderless"
          bordered={false}
          disabledDate={mergedDisabledDate}
          separator={
            <span
              className={`${prefixCls}-range-separator`}
              aria-hidden
            >
              ~
            </span>
          }
          suffixIcon={
            <img
              src={arrowIcon}
              alt=""
              className={`${prefixCls}-arrow-icon`}
            />
          }
          style={mergedWidth !== undefined ? { width: mergedWidth } : undefined}
          onChange={handleChange}
          {...restProps}
        />
      </ConfigProvider>
    </div>
  );
});

DateRangePicker.displayName = 'DateRangePicker';

export default DateRangePicker;
