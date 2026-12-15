import React from 'react';
import { Wrap } from '@vtx/co';
import { ServiceQualityLayout } from '@vtx/se';
import panelBackground from './assets/bg.png';
import './index.less';

const prefix = 'service-quality';

export default function ServiceQuality() {
  return (
    <div className={prefix}>
      <ServiceQualityLayout
        className={`${prefix}-layout`}
        panelBackgroundSrc={panelBackground}
      />
      <Wrap className={`${prefix}-side-left`} placement="left" aria-hidden />
      <Wrap className={`${prefix}-side-right`} placement="right" aria-hidden />
    </div>
  );
}