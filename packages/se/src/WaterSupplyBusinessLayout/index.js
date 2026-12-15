import React, { useEffect, useState } from 'react';
import { FactorCylinder } from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import { fetchWaterSupplyBusinessLayoutMetrics } from '../service/service';
import panelBg from './assets/panelBg.svg';
import decorBottom from './assets/decorBottom.svg';
import cornerTopLeft from './assets/cornerTopLeft.svg';
import cornerTopRight from './assets/cornerTopRight.svg';
import cornerBottomRight from './assets/cornerBottomRight.svg';
import cornerBottomLeft from './assets/cornerBottomLeft.svg';
import sideLineLeft from './assets/sideLineLeft.svg';
import sideLineRight from './assets/sideLineRight.svg';
import titleIcon from './assets/titleIcon.svg';
import './index.less';

const prefix = 'se-water-supply-business-layout';

const STATIC_CONFIG = {
  title: '供水业态布局',
  metrics: [
    { key: 'serviceArea', label: '服务面积', icon: 'fwmj', unit: 'km²' },
    { key: 'servicePopulation', label: '服务人口', icon: 'fwrk', unit: '万' },
  ],
};

const INITIAL_VALUES = {
  serviceArea: '-',
  servicePopulation: '-',
};

export default function WaterSupplyBusinessLayout() {
  const [values, setValues] = useState(INITIAL_VALUES);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      const metrics = await fetchWaterSupplyBusinessLayoutMetrics();

      if (cancelled) {
        return;
      }

      setValues(metrics);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  const { title, metrics } = STATIC_CONFIG;

  return (
    <div className={prefix}>
      <div className={`${prefix}-frame`}>
        <Image
          src={panelBg}
          wrapperClassName={`${prefix}-panel-bg`}
          width={238}
          height={245}
          alt=""
        />
        <Image
          src={decorBottom}
          wrapperClassName={`${prefix}-decor-bottom`}
          width={229}
          height={4}
          alt=""
        />
        <Image
          src={cornerTopLeft}
          wrapperClassName={`${prefix}-corner-top-left`}
          width={32}
          height={26}
          alt=""
        />
        <Image
          src={cornerTopRight}
          wrapperClassName={`${prefix}-corner-top-right`}
          width={32}
          height={26}
          alt=""
        />
        <Image
          src={cornerBottomRight}
          wrapperClassName={`${prefix}-corner-bottom-right`}
          width={23}
          height={28}
          alt=""
        />
        <Image
          src={cornerBottomLeft}
          wrapperClassName={`${prefix}-corner-bottom-left`}
          width={22}
          height={28}
          alt=""
        />
        <Image
          src={sideLineLeft}
          wrapperClassName={`${prefix}-side-line-left`}
          width={4}
          height={78}
          alt=""
        />
        <Image
          src={sideLineRight}
          wrapperClassName={`${prefix}-side-line-right`}
          width={4}
          height={78}
          alt=""
        />
        <div className={`${prefix}-top-dots`}>
          <span />
          <span />
          <span />
          <span className={`${prefix}-dot-orange`} />
          <span className={`${prefix}-dot-orange`} />
          <span />
        </div>
        <div className={`${prefix}-bottom-line`} />
      </div>
      <div className={`${prefix}-header`}>
        <Image
          src={titleIcon}
          wrapperClassName={`${prefix}-title-icon`}
          width={34}
          height={31}
          alt=""
        />
        <Text text={title} className={`${prefix}-title`} />
      </div>
      <div className={`${prefix}-metrics`}>
        {metrics.map((item) => (
          <FactorCylinder
            key={item.label}
            label={item.label}
            icon={item.icon}
            value={values[item.key]}
            unit={item.unit}
          />
        ))}
      </div>
    </div>
  );
}
