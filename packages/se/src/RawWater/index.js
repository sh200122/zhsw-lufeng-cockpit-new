import React, { useEffect, useState } from 'react';
import { Container, FactorVerticalLine } from '@vtx/co';
import {
  fetchRawWaterLineLength,
  fetchTotalStorageCapacity,
} from '../service/service';
import './index.less';

const prefix = 'se-raw-water';

const ITEMS = [
  { key: 'totalStorage', label: '总库容', icon: 'zkr', unit: '亿m³' },
  { key: 'rawWaterLine', label: '原水管网', icon: 'ysgw', unit: 'km' },
];

const INITIAL_VALUES = {
  totalStorage: '-',
  rawWaterLine: '-',
};

export default function RawWater() {
  const [values, setValues] = useState(INITIAL_VALUES);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      const [totalStorage, rawWaterLine] = await Promise.all([
        fetchTotalStorageCapacity(),
        fetchRawWaterLineLength(),
      ]);

      if (cancelled) {
        return;
      }

      setValues({
        totalStorage,
        rawWaterLine,
      });
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Container className={prefix} title="原水">
      <div className={`${prefix}-body`}>
        {ITEMS.map((item) => (
          <FactorVerticalLine
            key={item.key}
            label={item.label}
            icon={item.icon}
            value={values[item.key]}
            unit={item.unit}
          />
        ))}
      </div>
    </Container>
  );
}
