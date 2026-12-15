import React, { forwardRef, useMemo, useState } from 'react';
import { ConfigProvider, DatePicker as AntDatePicker, Select as AntSelect } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import classNames from 'classnames';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import arrowIcon from './assets/arrow.svg';
import './style';

dayjs.locale('zh-cn');

const prefixCls = 'ui-date-picker';

const DEFAULT_PICKER_OPTIONS = [
  { key: 'year', label: '年' },
  { key: 'month', label: '月' },
  { key: 'day', label: '日' },
];

const PICKER_FORMAT_MAP = {
  year: 'YYYY',
  month: 'YYYY-MM',
  day: 'YYYY-MM-DD',
};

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

function toAntPicker(picker) {
  return picker === 'day' ? 'date' : picker;
}

function createDisableFutureDate(picker) {
  return (current) => {
    if (!current) {
      return false;
    }

    const now = dayjs();

    if (picker === 'year') {
      return current.year() > now.year();
    }

    if (picker === 'month') {
      return current.startOf('month').isAfter(now.startOf('month'));
    }

    return current.startOf('day').isAfter(now.startOf('day'));
  };
}

function getNowByPicker(picker) {
  const now = dayjs();

  if (picker === 'year') {
    return now.startOf('year');
  }

  if (picker === 'month') {
    return now.startOf('month');
  }

  return now.startOf('day');
}

const DatePicker = forwardRef((props, ref) => {
  const {
    label,
    value,
    defaultValue,
    picker,
    defaultPicker = 'year',
    pickerOptions = DEFAULT_PICKER_OPTIONS,
    width,
    variant = 'filled',
    disableFuture = true,
    disabledDate,
    className,
    style,
    onChange,
    onPickerChange,
    ...restProps
  } = props;

  const [innerPicker, setInnerPicker] = useState(defaultPicker);
  const [innerValue, setInnerValue] = useState(() =>
    toDayjs(defaultValue) || getNowByPicker(defaultPicker),
  );

  const mergedPicker = picker ?? innerPicker;
  const mergedValue = value !== undefined ? toDayjs(value) : innerValue;
  const antPicker = toAntPicker(mergedPicker);
  const showPickerSwitch = picker === undefined;
  const isPlain = variant === 'plain';
  const mergedWidth = width ?? (isPlain ? undefined : 201);

  const mergedDisabledDate = useMemo(() => {
    if (disabledDate) {
      return disabledDate;
    }
    if (!disableFuture) {
      return undefined;
    }
    return createDisableFutureDate(mergedPicker);
  }, [disabledDate, disableFuture, mergedPicker]);

  const selectOptions = useMemo(
    () =>
      pickerOptions.map((item) => ({
        value: item.key,
        label: item.label,
      })),
    [pickerOptions],
  );

  const handlePickerChange = (nextPicker) => {
    const nextValue = getNowByPicker(nextPicker);

    if (picker === undefined) {
      setInnerPicker(nextPicker);
    }
    if (value === undefined) {
      setInnerValue(nextValue);
    }
    onPickerChange?.(nextPicker);
    onChange?.(nextValue.toDate?.() ?? nextValue, nextValue);
  };

  const handleDateChange = (nextValue) => {
    if (value === undefined) {
      setInnerValue(nextValue);
    }
    onChange?.(nextValue?.toDate?.() ?? nextValue, nextValue);
  };

  return (
    <div
      ref={ref}
      className={classNames(prefixCls, className, {
        [`${prefixCls}-with-label`]: label != null && label !== '',
        [`${prefixCls}-plain`]: isPlain,
      })}
      style={style}
      {...restProps}
    >
      {label != null && label !== '' && (
        <span className={`${prefixCls}-label`}>{label}</span>
      )}
      <ConfigProvider
        locale={zhCN}
        theme={{
          components: {
            Select: {
              colorText: '#ffffff',
              colorTextBase: '#ffffff',
              colorTextQuaternary: '#ffffff',
              colorTextPlaceholder: '#ffffff',
              optionSelectedColor: '#ffffff',
              colorBgContainer: 'transparent',
              colorBorder: 'transparent',
              hoverBorderColor: 'transparent',
              activeBorderColor: 'transparent',
              controlOutline: 'transparent',
              controlOutlineWidth: 0,
              lineWidthFocus: 0,
              selectorBg: 'transparent',
            },
          },
        }}
      >
        <div
          className={classNames(`${prefixCls}-control`, {
            [`${prefixCls}-control-fixed`]: !showPickerSwitch,
          })}
          style={mergedWidth !== undefined ? { width: mergedWidth } : undefined}
        >
          {showPickerSwitch && (
            <>
              <AntSelect
                className={`${prefixCls}-mode`}
                popupClassName={`${prefixCls}-mode-popup`}
                value={mergedPicker}
                options={selectOptions}
                variant="borderless"
                bordered={false}
                showSearch={false}
                suffixIcon={null}
                popupMatchSelectWidth={false}
                onChange={handlePickerChange}
              />
              <span className={`${prefixCls}-divider`} aria-hidden />
            </>
          )}
          <AntDatePicker
            className={`${prefixCls}-field`}
            popupClassName={`${prefixCls}-popup`}
            picker={antPicker}
            format={PICKER_FORMAT_MAP[mergedPicker] || PICKER_FORMAT_MAP.year}
            value={mergedValue}
            allowClear={false}
            variant="borderless"
            bordered={false}
            suffixIcon={
              <img
                src={arrowIcon}
                alt=""
                className={`${prefixCls}-arrow-icon`}
              />
            }
            onChange={handleDateChange}
          />
        </div>
      </ConfigProvider>
    </div>
  );
});

DatePicker.displayName = 'DatePicker';

export default DatePicker;
