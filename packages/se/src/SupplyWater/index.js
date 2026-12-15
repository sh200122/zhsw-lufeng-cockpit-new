import React, { useEffect, useState } from 'react';
import {
  Container,
  Factor,
  GeneralStatistics,
  LineStatistics,
} from '@vtx/co';
import { Image } from '@vtx/ui';
import classNames from 'classnames';
import {
  fetchPumpStationTotal,
  fetchSupplyWaterDaily30Average,
  fetchTotalWaterSupplyDeal,
  fetchWaterSupplyLineAnalyze,
  fetchWaterSupplyPlantTotal,
} from '../service/service';
import plantImage from './assets/plant.png';
import plantGlow from './assets/plantGlow.png';
import plantBase from './assets/plantBase.svg';
import factorLine from './assets/line.png';
import './index.less';

const prefix = 'se-supply-water';

const STATIC_CONFIG = {
  title: '供水',
  plant: { label: '供水厂', unit: '座' },
  leftFactors: [
    { label: '供水管网', unit: '条', line: 'right', key: 'pipeCount' },
    { label: '管网长度', unit: 'km', line: 'right', key: 'lineLength' },
  ],
  rightFactors: [
    { label: '供水能力', unit: '万吨/天', line: 'left', key: 'supplyCapacity' },
    { label: '近30天日均供水', unit: '万吨/天', line: 'left', key: 'daily30' },
  ],
  pumpStation: { label: '供水泵站', unit: '座' },
};

const INITIAL_VALUES = {
  plant: '-',
  pipeCount: '-',
  lineLength: '-',
  supplyCapacity: '-',
  daily30: '-',
  pumpStation: '-',
};

function SupplyFactor({ label, value, unit, line = 'left' }) {
  return (
    <div
      className={classNames(`${prefix}-factor`, `${prefix}-factor-${line}`)}
    >
      {line === 'left' && (
        <Image
          src={factorLine}
          wrapperClassName={classNames(
            `${prefix}-factor-line`,
            `${prefix}-factor-line-flip`,
          )}
          width={42}
          height={6}
          alt=""
        />
      )}
      <Factor label={label} value={value} unit={unit} theme="cyan" />
      {line === 'right' && (
        <Image
          src={factorLine}
          wrapperClassName={`${prefix}-factor-line`}
          width={42}
          height={6}
          alt=""
        />
      )}
    </div>
  );
}

export default function SupplyWater() {
  const [values, setValues] = useState(INITIAL_VALUES);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      const [
        plant,
        pumpStation,
        lineAnalyze,
        supplyCapacity,
        daily30,
      ] = await Promise.all([
        fetchWaterSupplyPlantTotal(),
        fetchPumpStationTotal(),
        fetchWaterSupplyLineAnalyze(),
        fetchTotalWaterSupplyDeal(),
        fetchSupplyWaterDaily30Average(),
      ]);

      if (cancelled) {
        return;
      }

      setValues({
        plant,
        pumpStation,
        pipeCount: lineAnalyze.count,
        lineLength: lineAnalyze.lineLength,
        supplyCapacity,
        daily30,
      });
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  const { title, plant, leftFactors, rightFactors, pumpStation } = STATIC_CONFIG;

  return (
    <Container className={prefix} title={title}>
      <div className={`${prefix}-body`}>
        <LineStatistics
          className={`${prefix}-line-statistics`}
          lineSrc={factorLine}
          label={plant.label}
          value={values.plant}
          unit={plant.unit}
        />
        <div className={`${prefix}-main`}>
          <div className={`${prefix}-side ${prefix}-side-left`}>
            {leftFactors.map((item) => (
              <SupplyFactor
                key={item.label}
                label={item.label}
                value={values[item.key]}
                unit={item.unit}
                line={item.line}
              />
            ))}
          </div>
          <div className={`${prefix}-center`}>
            <Image
              src={plantGlow}
              wrapperClassName={`${prefix}-plant-glow`}
              width={135}
              height={82}
              alt=""
            />
            <Image
              src={plantBase}
              wrapperClassName={`${prefix}-plant-base`}
              width={77}
              height={41}
              alt=""
            />
            <Image
              src={plantImage}
              wrapperClassName={`${prefix}-plant`}
              width={101}
              height={71}
              alt=""
            />
          </div>
          <div className={`${prefix}-side ${prefix}-side-right`}>
            {rightFactors.map((item) => (
              <SupplyFactor
                key={item.label}
                label={item.label}
                value={values[item.key]}
                unit={item.unit}
                line={item.line}
              />
            ))}
          </div>
        </div>
        <GeneralStatistics
          className={`${prefix}-pump-station`}
          label={pumpStation.label}
          value={values.pumpStation}
          unit={pumpStation.unit}
        />
      </div>
    </Container>
  );
}
