import React, { useEffect, useState } from 'react';
import { Container, FactorRing } from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import centerArrowLeft from './assets/centerArrowLeft.svg';
import centerArrowRight from './assets/centerArrowRight.svg';
import centerBase from './assets/centerBase.png';
import centerSideLeft from './assets/centerSideLeft.svg';
import centerSideRight from './assets/centerSideRight.svg';
import { fetchPressurePointOverviewData } from '../service/service';
import { buildPressurePointOverviewData } from './logic';
import './index.less';

const prefix = 'se-pressure-point-overview';

export default function OverviewStressPoints() {
  const [data, setData] = useState(() => buildPressurePointOverviewData());

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      const nextData = await fetchPressurePointOverviewData();

      if (!cancelled) {
        setData(nextData);
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={prefix}>
      <Container
        title="压力点总览"
        className={`${prefix}-container`}
        headerClassName={`${prefix}-container-header`}
        bodyClassName={`${prefix}-container-body`}
      >
        <div className={`${prefix}-content`}>
          <div className={`${prefix}-side ${prefix}-side-left`}>
            {data.leftItems.map((item) => (
              <div key={item.key} className={`${prefix}-ring-item`}>
                <FactorRing
                  label={item.label}
                  value={item.value}
                  unit={item.unit}
                  theme={item.theme}
                  icon={item.icon}
                />
              </div>
            ))}
          </div>

          <div className={`${prefix}-center`}>
            <Image
              src={centerSideLeft}
              wrapperClassName={`${prefix}-center-side ${prefix}-center-side-left`}
              width={17.061}
              height={88}
              alt=""
            />
            <Image
              src={centerSideRight}
              wrapperClassName={`${prefix}-center-side ${prefix}-center-side-right`}
              width={17}
              height={88}
              alt=""
            />
            <div className={`${prefix}-center-head`}>
              <Image
                src={centerArrowRight}
                wrapperClassName={`${prefix}-center-head-arrow ${prefix}-center-head-arrow-left`}
                width={10}
                height={12}
                alt=""
              />
              <div className={`${prefix}-center-head-main`}>
                <Text text="总数" className={`${prefix}-center-label`} />
                <div className={`${prefix}-center-value-row`}>
                  <Text text={data.totalFacilityNum} className={`${prefix}-center-value`} />
                  <Text text="个" className={`${prefix}-center-unit`} />
                </div>
              </div>
              <Image
                src={centerArrowLeft}
                wrapperClassName={`${prefix}-center-head-arrow ${prefix}-center-head-arrow-right`}
                width={10}
                height={12}
                alt=""
              />
            </div>
            <Image
              src={centerBase}
              wrapperClassName={`${prefix}-center-base`}
              width={160}
              height={110}
              alt=""
            />
          </div>

          <div className={`${prefix}-side ${prefix}-side-right`}>
            {data.rightItems.map((item) => (
              <div key={item.key} className={`${prefix}-ring-item`}>
                <FactorRing
                  label={item.label}
                  value={item.value}
                  unit={item.unit}
                  theme={item.theme}
                  icon={item.icon}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
