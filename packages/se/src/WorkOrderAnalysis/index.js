import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import dayjs from 'dayjs';
import { CircleTitle, Container, GDProgress, MyEmpty, PieChart } from '@vtx/co';
import { DatePicker } from '@vtx/ui';
import { fetchWorkOrderAnalysisData } from '../service/service';
import {
  DEFAULT_WORK_ORDER_PROGRESS_ITEMS,
  DEFAULT_WORK_ORDER_SOURCE_ITEMS,
  WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
  WORK_ORDER_ANALYSIS_DEFAULT_MONTH,
  WORK_ORDER_ANALYSIS_DISPLAY_TOTAL,
  WORK_ORDER_ANALYSIS_HIGH_FREQUENCY_TITLE,
  WORK_ORDER_ANALYSIS_SOURCE_PICKER_OPTIONS,
  WORK_ORDER_ANALYSIS_SOURCE_TITLE,
  WORK_ORDER_ANALYSIS_TITLE,
  WORK_ORDER_ANALYSIS_TOTAL_LABEL,
  formatWorkOrderAnalysisDate,
  getWorkOrderProgressMaxValue,
  normalizeWorkOrderDisplayTotal,
  normalizeWorkOrderAnalysisDate,
  normalizeWorkOrderAnalysisPicker,
  normalizeWorkOrderProgressItems,
  normalizeWorkOrderSourceItems,
} from './logic';
import './index.less';

const prefix = 'se-work-order-analysis';

function hasWorkOrderSourceData(items) {
  return Array.isArray(items) && items.some((item) => Number(item?.value) > 0);
}

function hasWorkOrderProgressData(items) {
  return Array.isArray(items) && items.some((item) => Number(item?.value) > 0);
}

function getPickerStartUnit(picker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER) {
  if (picker === 'year') {
    return 'year';
  }

  if (picker === 'day') {
    return 'day';
  }

  return 'month';
}

function toDatePickerValue(value, picker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER) {
  const normalizedPicker = normalizeWorkOrderAnalysisPicker(picker);
  const startUnit = getPickerStartUnit(normalizedPicker);

  if (dayjs.isDayjs(value)) {
    return value.startOf(startUnit);
  }

  if (value instanceof Date) {
    const parsedDate = dayjs(value);
    return parsedDate.isValid()
      ? parsedDate.startOf(startUnit)
      : toDatePickerValue(WORK_ORDER_ANALYSIS_DEFAULT_MONTH, 'month');
  }

  const normalizedValue = normalizeWorkOrderAnalysisDate(value, normalizedPicker);

  if (normalizedPicker === 'year') {
    return dayjs(`${normalizedValue}-01-01`).startOf('year');
  }

  if (normalizedPicker === 'day') {
    return dayjs(normalizedValue).startOf('day');
  }

  return dayjs(`${normalizedValue}-01`).startOf('month');
}

function SourceDateExtra({ value, defaultPicker, onChange, onPickerChange }) {
  return (
    <div className={`${prefix}-source-extra`}>
      <DatePicker
        variant="plain"
        defaultPicker={defaultPicker}
        pickerOptions={WORK_ORDER_ANALYSIS_SOURCE_PICKER_OPTIONS}
        value={value}
        className={`${prefix}-source-picker`}
        onChange={onChange}
        onPickerChange={onPickerChange}
      />
    </div>
  );
}

export default function WorkOrderAnalysis(props = {}) {
  const {
    title = WORK_ORDER_ANALYSIS_TITLE,
    sourceTitle = WORK_ORDER_ANALYSIS_SOURCE_TITLE,
    highFrequencyTitle = WORK_ORDER_ANALYSIS_HIGH_FREQUENCY_TITLE,
    totalLabel = WORK_ORDER_ANALYSIS_TOTAL_LABEL,
    displayTotal,
    sourceItems,
    progressItems,
    dateValue,
    monthValue,
    defaultPicker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
    onDateChange,
    onPickerChange,
    onMonthChange,
    requestEnabled = true,
    tenantId,
    queryParams,
    onDataLoad,
    className,
    style,
    ...otherProps
  } = props;
  const hasDisplayTotalProp = Object.prototype.hasOwnProperty.call(props, 'displayTotal');
  const hasSourceItemsProp = Object.prototype.hasOwnProperty.call(props, 'sourceItems');
  const hasProgressItemsProp = Object.prototype.hasOwnProperty.call(props, 'progressItems');
  const shouldRequest =
    requestEnabled &&
    (!hasDisplayTotalProp || !hasSourceItemsProp || !hasProgressItemsProp);
  const initialPicker = normalizeWorkOrderAnalysisPicker(defaultPicker);

  const [innerPickerValue, setInnerPickerValue] = useState(initialPicker);
  const [innerDateValue, setInnerDateValue] = useState(() =>
    toDatePickerValue(WORK_ORDER_ANALYSIS_DEFAULT_MONTH, initialPicker),
  );
  const [requestLoaded, setRequestLoaded] = useState(!shouldRequest);
  const [requestData, setRequestData] = useState({
    displayTotal: 0,
    sourceItems: [],
    progressItems: [],
  });

  const mergedPickerValue = innerPickerValue;
  const controlledDateValue = dateValue ?? monthValue;
  const mergedDateValue = controlledDateValue !== undefined
    ? toDatePickerValue(controlledDateValue, mergedPickerValue)
    : innerDateValue;
  const resolvedAnalysisDate = formatWorkOrderAnalysisDate(
    mergedDateValue.toDate(),
    mergedPickerValue,
  );
  const queryParamsKey = useMemo(() => JSON.stringify(queryParams || {}), [queryParams]);
  const resolvedQueryParams = useMemo(() => JSON.parse(queryParamsKey), [queryParamsKey]);
  const resolvedDisplayTotalSource = hasDisplayTotalProp
    ? displayTotal
    : shouldRequest
      ? requestData.displayTotal
      : WORK_ORDER_ANALYSIS_DISPLAY_TOTAL;
  const resolvedSourceItemsSource = hasSourceItemsProp
    ? sourceItems
    : shouldRequest
      ? requestData.sourceItems
      : DEFAULT_WORK_ORDER_SOURCE_ITEMS;
  const resolvedProgressItemsSource = hasProgressItemsProp
    ? progressItems
    : shouldRequest
      ? requestData.progressItems
      : DEFAULT_WORK_ORDER_PROGRESS_ITEMS;

  useEffect(() => {
    if (!shouldRequest) {
      setRequestLoaded(true);
      return undefined;
    }

    let cancelled = false;
    setRequestLoaded(false);

    async function loadData() {
      let nextData = {
        displayTotal: 0,
        sourceItems: [],
        progressItems: [],
      };

      try {
        nextData = await fetchWorkOrderAnalysisData({
          analysisPicker: mergedPickerValue,
          analysisDate: resolvedAnalysisDate,
          tenantId,
          ...resolvedQueryParams,
        });
      } catch (error) {
        nextData = {
          displayTotal: 0,
          sourceItems: [],
          progressItems: [],
        };
      }

      if (cancelled) {
        return;
      }

      setRequestData(nextData);
      setRequestLoaded(true);
      onDataLoad?.(nextData);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [
    mergedPickerValue,
    onDataLoad,
    queryParamsKey,
    resolvedAnalysisDate,
    resolvedQueryParams,
    shouldRequest,
    tenantId,
  ]);

  const normalizedSourceItems = useMemo(
    () => normalizeWorkOrderSourceItems(resolvedSourceItemsSource),
    [resolvedSourceItemsSource],
  );
  const normalizedProgressItems = useMemo(
    () => normalizeWorkOrderProgressItems(resolvedProgressItemsSource),
    [resolvedProgressItemsSource],
  );
  const progressMaxValue = useMemo(
    () => getWorkOrderProgressMaxValue(normalizedProgressItems),
    [normalizedProgressItems],
  );
  const resolvedDisplayTotal = useMemo(
    () => normalizeWorkOrderDisplayTotal(resolvedDisplayTotalSource),
    [resolvedDisplayTotalSource],
  );
  const showSourceEmpty =
    (!shouldRequest || requestLoaded) &&
    !hasWorkOrderSourceData(normalizedSourceItems);
  const showProgressEmpty =
    (!shouldRequest || requestLoaded) &&
    !hasWorkOrderProgressData(normalizedProgressItems);

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <CircleTitle title={title} className={`${prefix}-title`} />

      <div className={`${prefix}-sections`}>
        <Container
          title={sourceTitle}
          className={`${prefix}-container ${prefix}-source-container`}
          headerClassName={`${prefix}-header ${prefix}-source-header`}
          bodyClassName={`${prefix}-body ${prefix}-source-body`}
          extra={(
            <SourceDateExtra
              defaultPicker={initialPicker}
              value={mergedDateValue}
              onPickerChange={(nextPicker) => {
                const normalizedPicker = normalizeWorkOrderAnalysisPicker(nextPicker);
                setInnerPickerValue(normalizedPicker);
                onPickerChange?.(normalizedPicker);
              }}
              onChange={(date, dayjsValue) => {
                const nextValue =
                  dayjsValue && dayjsValue.isValid()
                    ? dayjsValue
                    : toDatePickerValue(WORK_ORDER_ANALYSIS_DEFAULT_MONTH, mergedPickerValue);

                if (controlledDateValue === undefined) {
                  setInnerDateValue(nextValue);
                }

                onDateChange?.(date, dayjsValue);
                onMonthChange?.(date, dayjsValue);
              }}
            />
          )}
        >
          {showSourceEmpty ? (
            <div className={`${prefix}-empty-wrap ${prefix}-source-empty-wrap`}>
              <MyEmpty
                type="charts"
                text="暂无数据"
                className={`${prefix}-empty`}
              />
            </div>
          ) : (
            <div className={`${prefix}-source-content`}>
              <div className={`${prefix}-source-chart-shell`}>
                <PieChart
                  data={normalizedSourceItems}
                  gap={0}
                  unit="件"
                  chartSize={130}
                  legendWidth={225}
                  showTooltip={false}
                  className={`${prefix}-source-chart`}
                />
                <div className={`${prefix}-source-total`} aria-hidden>
                  <span className={`${prefix}-source-total-value`}>{resolvedDisplayTotal}</span>
                  <span className={`${prefix}-source-total-label`}>{totalLabel}</span>
                </div>
              </div>
            </div>
          )}
        </Container>

        <Container
          title={highFrequencyTitle}
          className={`${prefix}-container ${prefix}-progress-container`}
          headerClassName={`${prefix}-header`}
          bodyClassName={`${prefix}-body ${prefix}-progress-body`}
        >
          {showProgressEmpty ? (
            <div className={`${prefix}-empty-wrap ${prefix}-progress-empty-wrap`}>
              <MyEmpty
                type="charts"
                text="暂无数据"
                className={`${prefix}-empty`}
              />
            </div>
          ) : (
            <GDProgress
              items={normalizedProgressItems}
              maxValue={progressMaxValue}
              chartWidth={226}
              listWidth={164}
              rowGap={9}
              className={`${prefix}-progress`}
            />
          )}
        </Container>
      </div>
    </div>
  );
}
