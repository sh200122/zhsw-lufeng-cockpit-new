import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import dayjs from 'dayjs';
import { Image, Text, DatePicker } from '@vtx/ui';
import { fetchWaterSupplyPlantFacilities } from '../service/service';
import titleIcon from '../WaterSupplyBusinessLayout/assets/titleIcon.svg';
import facilityArrow from './assets/arrow1.png';
import {
  EFFICIENT_MARKETING_DEFAULT_FACILITY_NAME,
  EFFICIENT_MARKETING_LEFT_SECTION_TITLE,
  EFFICIENT_MARKETING_RIGHT_SECTION_TITLE,
  normalizeFacilityOptions,
  resolveFacilityIndex,
  shiftFacilityIndex,
} from './logic';
import './index.less';

const prefix = 'se-efficient-marketing-header';

export function EfficientMarketingSectionHeader(props = {}) {
  const { title, iconSrc = titleIcon, className, style } = props;

  return (
    <div className={classNames(`${prefix}-section`, className)} style={style}>
      <Image
        src={iconSrc}
        alt=""
        wrapperClassName={`${prefix}-section-icon`}
        width={34}
        height={31}
      />
      <Text text={title} className={`${prefix}-section-title`} />
    </div>
  );
}

export function EfficientMarketingFacilityPicker(props = {}) {
  const {
    facilities,
    value,
    defaultFacilityName = EFFICIENT_MARKETING_DEFAULT_FACILITY_NAME,
    onChange,
    className,
    style,
  } = props;
  const [remoteFacilities, setRemoteFacilities] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const resolvedFacilities = useMemo(
    () => normalizeFacilityOptions(facilities ?? remoteFacilities),
    [facilities, remoteFacilities],
  );

  useEffect(() => {
    if (facilities !== undefined) {
      return undefined;
    }

    let cancelled = false;

    fetchWaterSupplyPlantFacilities()
      .then((rows) => {
        if (!cancelled) {
          setRemoteFacilities(rows);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRemoteFacilities([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [facilities]);

  useEffect(() => {
    setActiveIndex(resolveFacilityIndex(resolvedFacilities, value?.id ?? value));
  }, [resolvedFacilities, value]);

  const activeFacility = resolvedFacilities[activeIndex];
  const facilityName = activeFacility?.name || defaultFacilityName;
  const canSwitch = resolvedFacilities.length > 1;

  const handleShift = (direction) => {
    if (!canSwitch) {
      return;
    }

    const nextIndex = shiftFacilityIndex(activeIndex, direction, resolvedFacilities.length);
    const nextFacility = resolvedFacilities[nextIndex];

    setActiveIndex(nextIndex);
    onChange?.(nextFacility);
  };

  return (
    <div className={classNames(`${prefix}-facility-picker`, className)} style={style}>
      <div className={`${prefix}-facility-inner`}>
        <button
          type="button"
          className={classNames(`${prefix}-facility-arrow`, `${prefix}-facility-arrow-prev`)}
          disabled={!canSwitch}
          onClick={() => handleShift('prev')}
          aria-label="上一个水厂"
        >
          <Image src={facilityArrow} alt="" width={15} height={12} />
        </button>
        <Text text={facilityName} className={`${prefix}-facility-name`} />
        <button
          type="button"
          className={classNames(`${prefix}-facility-arrow`, `${prefix}-facility-arrow-next`)}
          disabled={!canSwitch}
          onClick={() => handleShift('next')}
          aria-label="下一个水厂"
        >
          <Image src={facilityArrow} alt="" width={15} height={12} />
        </button>
      </div>
    </div>
  );
}

export function EfficientMarketingMonthPicker(props = {}) {
  const {
    value,
    defaultValue = dayjs().startOf('month'),
    onChange,
    className,
    style,
  } = props;

  return (
    <DatePicker
      picker="month"
      value={value}
      defaultValue={defaultValue}
      width={201}
      className={classNames(`${prefix}-month-picker`, `${prefix}-year-picker`, className)}
      style={style}
      onChange={onChange}
    />
  );
}

export function EfficientMarketingYearPicker(props = {}) {
  return (
    <EfficientMarketingMonthPicker
      {...props}
      defaultValue={props.defaultValue ?? dayjs().startOf('month')}
    />
  );
}

export function EfficientMarketingLeftToolbar(props = {}) {
  const {
    sectionTitle = EFFICIENT_MARKETING_LEFT_SECTION_TITLE,
    facilities,
    facilityId,
    onFacilityChange,
    className,
    style,
  } = props;

  return (
    <div className={classNames(`${prefix}-toolbar`, className)} style={style}>
      <div className={`${prefix}-toolbar-left`}>
        <EfficientMarketingSectionHeader title={sectionTitle} />
        <EfficientMarketingFacilityPicker
          facilities={facilities}
          value={facilityId}
          onChange={onFacilityChange}
        />
      </div>
    </div>
  );
}

export function EfficientMarketingRightToolbar(props = {}) {
  const {
    sectionTitle = EFFICIENT_MARKETING_RIGHT_SECTION_TITLE,
    monthValue,
    yearValue,
    defaultMonthValue = dayjs().startOf('month'),
    defaultYearValue = defaultMonthValue,
    onMonthChange,
    onYearChange,
    className,
    style,
  } = props;
  const resolvedMonthValue = monthValue ?? yearValue;
  const handleMonthChange = onMonthChange ?? onYearChange;

  return (
    <div className={classNames(`${prefix}-toolbar`, className)} style={style}>
      <EfficientMarketingSectionHeader title={sectionTitle} />
      <EfficientMarketingMonthPicker
        value={resolvedMonthValue}
        defaultValue={defaultMonthValue ?? defaultYearValue}
        onChange={handleMonthChange}
      />
    </div>
  );
}

export {
  EFFICIENT_MARKETING_LEFT_SECTION_TITLE,
  EFFICIENT_MARKETING_RIGHT_SECTION_TITLE,
  EFFICIENT_MARKETING_DEFAULT_FACILITY_NAME,
} from './logic';
