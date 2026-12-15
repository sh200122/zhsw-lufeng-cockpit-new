import React from 'react';
import SLZT, { leftPlaceholder as slztLeft } from './SLZT';
import YLZT, { leftPlaceholder as ylztLeft } from './YLZT';

export const TRANSMISSION_TOPIC_TABS = [
  { key: 'pressure', label: '压力专题' },
  { key: 'volume', label: '水量专题' },
];

export function TransmissionDistributionLeftPanel({ topic }) {
  return (
    <div className="water-supply-dispatch-left-panel">
      {topic === 'pressure' ? ylztLeft : slztLeft}
    </div>
  );
}

export const rightPlaceholder = null;

export default function TransmissionDistribution({
  layerToggleContainer,
  detailModalContainer,
  onCreatedMap,
  topic = 'pressure',
}) {
  const ActiveMap = topic === 'pressure' ? YLZT : SLZT;

  return (
    <ActiveMap
      layerToggleContainer={layerToggleContainer}
      detailModalContainer={detailModalContainer}
      onCreatedMap={onCreatedMap}
    />
  );
}
