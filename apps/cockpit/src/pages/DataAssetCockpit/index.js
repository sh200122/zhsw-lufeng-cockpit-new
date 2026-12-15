import React from 'react';
import { Wrap } from '@vtx/co';
import {
  RawWater,
  SupplyWater,
  UseWater,
  WaterSupplyBusinessLayout,
} from '@vtx/se';
import MainVisual from './MainVisual';
import './index.less';

const prefix = 'data-asset-cockpit';

export default function DataAssetCockpit() {
  return (
    <div className={prefix}>
      <div className={`${prefix}-center`}>
        <MainVisual />
      </div>
      <Wrap className={`${prefix}-left`} placement="left">
        <WaterSupplyBusinessLayout />
      </Wrap>
      <Wrap className={`${prefix}-right`} placement="right">
        <RawWater />
        <SupplyWater />
        <UseWater />
      </Wrap>
    </div>
  );
}
