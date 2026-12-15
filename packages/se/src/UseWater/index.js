import React, { useEffect, useState } from 'react';
import { Container, FactorCircleWave } from '@vtx/co';
import { fetchUseWaterMetrics } from '../service/service';
import './index.less';

const prefix = 'se-use-water';

const STATIC_CONFIG = {
  title: '用水',
  items: [
    { key: 'waterUser', label: '用水户', icon: 'ysh', theme: 'green', unit: '户' },
    {
      key: 'residentialCommunity',
      label: '居民小区',
      icon: 'jmxq',
      theme: 'green',
      unit: '个',
    },
  ],
};

const INITIAL_VALUES = {
  waterUser: '-',
  residentialCommunity: '-',
};

export default function UseWater() {
  const [values, setValues] = useState(INITIAL_VALUES);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      const next = await fetchUseWaterMetrics();

      if (cancelled) {
        return;
      }

      setValues(next);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  const { title, items } = STATIC_CONFIG;

  return (
    <Container className={prefix} title={title}>
      <div className={`${prefix}-body`}>
        {items.map((item) => (
          <FactorCircleWave
            key={item.label}
            label={item.label}
            icon={item.icon}
            theme={item.theme}
            value={values[item.key]}
            unit={item.unit}
          />
        ))}
      </div>
    </Container>
  );
}
