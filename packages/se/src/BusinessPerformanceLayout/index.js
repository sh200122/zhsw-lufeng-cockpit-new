import React, { useMemo, useState } from 'react';
import classNames from 'classnames';
import BusinessPerformance from '../BusinessPerformance';
import RealtimeMonitoring from '../RealtimeMonitoring';
import { EfficientMarketingLeftToolbar } from '../EfficientMarketingHeader';
import {
  BUSINESS_PERFORMANCE_LAYOUT_HEIGHT,
  BUSINESS_PERFORMANCE_LAYOUT_SECTIONS,
  BUSINESS_PERFORMANCE_LAYOUT_WIDTH,
  normalizeBusinessPerformanceLayoutStyle,
} from './logic';
import './index.less';

const prefix = 'se-business-performance-layout';

export default function BusinessPerformanceLayout(props = {}) {
  const {
    className,
    style,
    facilities,
    facilityId: controlledFacilityId,
    onFacilityChange,
    businessPerformanceProps,
    realtimeMonitoringProps,
    ...otherProps
  } = props;
  const [activeFacility, setActiveFacility] = useState(null);

  const resolvedFacilityId = controlledFacilityId ?? activeFacility?.id;
  const requestParams = useMemo(
    () => ({
      ...(businessPerformanceProps?.requestParams || {}),
      ...(resolvedFacilityId ? { facilityId: resolvedFacilityId } : null),
    }),
    [businessPerformanceProps?.requestParams, resolvedFacilityId],
  );

  const handleFacilityChange = (facility) => {
    setActiveFacility(facility);
    onFacilityChange?.(facility);
  };

  return (
    <div
      className={classNames(prefix, className)}
      style={normalizeBusinessPerformanceLayoutStyle(style)}
      {...otherProps}
    >
      <EfficientMarketingLeftToolbar
        facilities={facilities}
        facilityId={resolvedFacilityId}
        onFacilityChange={handleFacilityChange}
        className={`${prefix}-toolbar`}
      />

      <div
        className={`${prefix}-business-performance`}
        style={{ top: BUSINESS_PERFORMANCE_LAYOUT_SECTIONS.businessPerformance.top }}
      >
        <BusinessPerformance
          {...businessPerformanceProps}
          requestParams={requestParams}
        />
      </div>

      <div
        className={`${prefix}-realtime-monitoring`}
        style={{ top: BUSINESS_PERFORMANCE_LAYOUT_SECTIONS.realtimeMonitoring.top }}
      >
        <RealtimeMonitoring
          {...realtimeMonitoringProps}
          facilityId={resolvedFacilityId}
        />
      </div>
    </div>
  );
}

export {
  BUSINESS_PERFORMANCE_LAYOUT_WIDTH,
  BUSINESS_PERFORMANCE_LAYOUT_HEIGHT,
  BUSINESS_PERFORMANCE_LAYOUT_SECTIONS,
  BUSINESS_PERFORMANCE_LAYOUT_SECTION_TITLE,
} from './logic';
