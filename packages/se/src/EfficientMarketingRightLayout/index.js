import React, { useMemo, useState } from 'react';
import classNames from 'classnames';
import dayjs from 'dayjs';
import LeakageControl from '../LeakageControl';
import LeakageControlWork from '../LeakageControlWork';
import { EfficientMarketingRightToolbar } from '../EfficientMarketingHeader';
import {
  EFFICIENT_MARKETING_RIGHT_LAYOUT_HEIGHT,
  EFFICIENT_MARKETING_RIGHT_LAYOUT_SECTIONS,
  EFFICIENT_MARKETING_RIGHT_LAYOUT_WIDTH,
  buildEfficientMarketingMonthRequestParams,
  normalizeEfficientMarketingRightLayoutStyle,
  toLeakageControlMonthValue,
} from './logic';
import './index.less';

const prefix = 'se-efficient-marketing-right-layout';

export default function EfficientMarketingRightLayout(props = {}) {
  const {
    className,
    style,
    monthValue: controlledMonthValue,
    yearValue: controlledYearValue,
    onMonthChange,
    onYearChange,
    leakageControlProps,
    leakageControlWorkProps,
    ...otherProps
  } = props;
  const [innerMonthValue, setInnerMonthValue] = useState(dayjs().startOf('month'));

  const resolvedMonthValue = controlledMonthValue ?? controlledYearValue ?? innerMonthValue;
  const requestParams = useMemo(
    () => buildEfficientMarketingMonthRequestParams(resolvedMonthValue),
    [resolvedMonthValue],
  );

  const handleMonthChange = (nextValue) => {
    const normalizedValue = dayjs.isDayjs(nextValue)
      ? nextValue.startOf('month')
      : dayjs(nextValue).startOf('month');

    if (controlledMonthValue === undefined && controlledYearValue === undefined) {
      setInnerMonthValue(normalizedValue);
    }
    onMonthChange?.(normalizedValue);
    onYearChange?.(normalizedValue);
  };

  return (
    <div
      className={classNames(prefix, className)}
      style={normalizeEfficientMarketingRightLayoutStyle(style)}
      {...otherProps}
    >
      <EfficientMarketingRightToolbar
        monthValue={resolvedMonthValue}
        onMonthChange={handleMonthChange}
        className={`${prefix}-toolbar`}
      />

      <div
        className={`${prefix}-leakage-control`}
        style={{ top: EFFICIENT_MARKETING_RIGHT_LAYOUT_SECTIONS.leakageControl.top }}
      >
        <LeakageControl
          {...leakageControlProps}
          monthValue={toLeakageControlMonthValue(resolvedMonthValue)}
        />
      </div>

      <div
        className={`${prefix}-leakage-control-work`}
        style={{ top: EFFICIENT_MARKETING_RIGHT_LAYOUT_SECTIONS.leakageControlWork.top }}
      >
        <LeakageControlWork
          {...leakageControlWorkProps}
          requestParams={requestParams}
        />
      </div>
    </div>
  );
}

export {
  EFFICIENT_MARKETING_RIGHT_LAYOUT_WIDTH,
  EFFICIENT_MARKETING_RIGHT_LAYOUT_HEIGHT,
  EFFICIENT_MARKETING_RIGHT_LAYOUT_SECTIONS,
} from './logic';
