import React, { useEffect, useState } from 'react';
import { ConfigurationFactor } from '@vtx/co';
import { Text } from '@vtx/ui';
import { fetchDataOverviewPanelItems } from '../service/service';
import { buildDataOverviewItems } from './logic';
import './index.less';

const prefix = 'se-data-overview-panel';

export default function OverviewConfigurationData() {
  const [items, setItems] = useState(() => buildDataOverviewItems([]));

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      const nextItems = await fetchDataOverviewPanelItems();

      if (!cancelled) {
        setItems(nextItems);
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={prefix}>
      <Text text="数据概览" className={`${prefix}-title`} />
      <div className={`${prefix}-grid`}>
        {items.map((item, index) => (
          <ConfigurationFactor
            key={`${item.label}-${index}`}
            label={item.label}
            value={item.value}
            unit={item.unit}
            className={`${prefix}-item`}
          />
        ))}
      </div>
    </div>
  );
}
