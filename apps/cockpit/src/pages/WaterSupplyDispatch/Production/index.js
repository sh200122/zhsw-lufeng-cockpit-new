import React from 'react';
import { CapsuleButton, VerticalTabs } from '@vtx/ui';
import ztDiagram from './assets/ZT.png';
import backIcon from './Dispatch/assets/back.svg';

export const rightPlaceholder = null;
export const PRODUCTION_VIEW_TABS = [
  { key: 'monitor', label: '实时监控' },
  { key: 'video', label: '视频监控' },
];

export function ProductionDispatchButton(props) {
  const { onClick } = props;

  return (
    <CapsuleButton
      className="water-supply-dispatch-production-dispatch-btn"
      onClick={onClick}
    >
      供水调度
    </CapsuleButton>
  );
}

export function ProductionDispatchBackButton(props) {
  const { onClick } = props;

  return (
    <CapsuleButton
      className="water-supply-dispatch-production-dispatch-back"
      width={95}
      onClick={onClick}
    >
      <span className="water-supply-dispatch-production-dispatch-back-inner">
        <img
          className="water-supply-dispatch-production-dispatch-back-icon"
          src={backIcon}
          alt=""
          draggable={false}
        />
        <span>返回</span>
      </span>
    </CapsuleButton>
  );
}

export default function Production(props) {
  const { productionView = PRODUCTION_VIEW_TABS[0].key, onProductionViewChange } = props;

  return (
    <div className="water-supply-dispatch-production">
      <VerticalTabs
        className="water-supply-dispatch-production-tabs"
        items={PRODUCTION_VIEW_TABS}
        value={productionView}
        onChange={onProductionViewChange}
      />
      <img
        className="water-supply-dispatch-production-diagram"
        src={ztDiagram}
        alt="水厂生产工艺概化图"
        draggable={false}
      />
    </div>
  );
}
