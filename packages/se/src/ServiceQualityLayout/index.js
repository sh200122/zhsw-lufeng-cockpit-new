import React from 'react';
import classNames from 'classnames';
import { Image } from '@vtx/ui';
import CustomerOrderOverview from '../CustomerOrderOverview';
import WorkOrderAnalysis from '../WorkOrderAnalysis';
import WorkOrderTracking from '../WorkOrderTracking';
import {
  SERVICE_QUALITY_PANEL,
  normalizeServiceQualityLayoutStyle,
} from './logic';
import './index.less';

const prefix = 'se-service-quality-layout';

function PanelFrame({ panelBackgroundSrc }) {
  if (panelBackgroundSrc) {
    return (
      <div className={`${prefix}-panel ${prefix}-panel-image`} aria-hidden>
        <Image
          src={panelBackgroundSrc}
          wrapperClassName={`${prefix}-panel-bg`}
          width={SERVICE_QUALITY_PANEL.width}
          height={SERVICE_QUALITY_PANEL.height}
          alt=""
        />
      </div>
    );
  }

  return (
    <div className={`${prefix}-panel`} aria-hidden>
      <span className={`${prefix}-corner ${prefix}-corner-top-left`} />
      <span className={`${prefix}-corner ${prefix}-corner-top-right`} />
      <span className={`${prefix}-corner ${prefix}-corner-bottom-right`} />
      <span className={`${prefix}-corner ${prefix}-corner-bottom-left`} />
    </div>
  );
}

export default function ServiceQualityLayout(props = {}) {
  const {
    className,
    style,
    panelBackgroundSrc,
    customerOrderOverviewProps,
    workOrderTrackingProps,
    workOrderAnalysisProps,
    ...otherProps
  } = props;

  return (
    <div
      className={classNames(prefix, className)}
      style={normalizeServiceQualityLayoutStyle(style)}
      {...otherProps}
    >
      <PanelFrame panelBackgroundSrc={panelBackgroundSrc} />

      <div className={`${prefix}-columns`}>
        <div className={`${prefix}-column ${prefix}-column-left`}>
          <CustomerOrderOverview {...customerOrderOverviewProps} />
        </div>
        <div className={`${prefix}-column ${prefix}-column-center`}>
          <WorkOrderTracking {...workOrderTrackingProps} />
        </div>
        <div className={`${prefix}-column ${prefix}-column-right`}>
          <WorkOrderAnalysis {...workOrderAnalysisProps} />
        </div>
      </div>
    </div>
  );
}
