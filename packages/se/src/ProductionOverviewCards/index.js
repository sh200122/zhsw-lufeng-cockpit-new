import React, { useEffect, useState } from 'react';
import { Factor } from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import { fetchProductionOverviewData } from '../service/service';
import { PLACEHOLDER } from './logic';
import panelBg from './assets/panelBg.svg';
import decorBottom from './assets/decorBottom.svg';
import cornerTopLeft from './assets/cornerTopLeft.svg';
import cornerTopRight from './assets/cornerTopRight.svg';
import cornerBottomRight from './assets/cornerBottomRight.svg';
import cornerBottomLeft from './assets/cornerBottomLeft.svg';
import sideLineLeft from './assets/sideLineLeft.svg';
import sideLineRight from './assets/sideLineRight.svg';
import baseGlow from './assets/baseGlow.png';
import sparkBlue from './assets/sparkBlue.svg';
import sparkGreen from './assets/sparkGreen.svg';
import sparkOrange from './assets/sparkOrange.svg';
import midLine from './assets/midLine.png';
import qualityWave from './assets/qualityWave.png';
import topTitleBg from './assets/topTitleBg.png';
import topTitleIcon from './assets/topTitleIcon.svg';
import './index.less';

const prefix = 'se-production-overview-cards';

const DEFAULT_DATA = {
  title: PLACEHOLDER,
  loadRatio: PLACEHOLDER,
  totalWaterSupply: PLACEHOLDER,
  totalWaterSupplyDeal: PLACEHOLDER,
  outPressure: {
    value: PLACEHOLDER,
    unit: '',
  },
  inQuality: {
    residualChlorine: { value: PLACEHOLDER, unit: '' },
    turbidity: { value: PLACEHOLDER, unit: '' },
    ph: { value: PLACEHOLDER, unit: '' },
  },
  outQuality: {
    residualChlorine: { value: PLACEHOLDER, unit: '' },
    turbidity: { value: PLACEHOLDER, unit: '' },
    ph: { value: PLACEHOLDER, unit: '' },
  },
};

function CardShell({ children, className = '' }) {
  return (
    <div className={`${prefix}-card ${className}`}>
      <div className={`${prefix}-card-frame`}>
        <Image src={panelBg} wrapperClassName={`${prefix}-panel-bg`} width={187} height={229} alt="" />
        <Image src={decorBottom} wrapperClassName={`${prefix}-decor-bottom`} width={178} height={4} alt="" />
        <Image src={cornerTopLeft} wrapperClassName={`${prefix}-corner-top-left`} width={32} height={26} alt="" />
        <Image src={cornerTopRight} wrapperClassName={`${prefix}-corner-top-right`} width={32} height={26} alt="" />
        <Image src={cornerBottomRight} wrapperClassName={`${prefix}-corner-bottom-right`} width={23} height={28} alt="" />
        <Image src={cornerBottomLeft} wrapperClassName={`${prefix}-corner-bottom-left`} width={22} height={28} alt="" />
        <Image src={sideLineLeft} wrapperClassName={`${prefix}-side-line-left`} width={4} height={78} alt="" />
        <Image src={sideLineRight} wrapperClassName={`${prefix}-side-line-right`} width={4} height={78} alt="" />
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
      {children}
    </div>
  );
}

function CenterFactor({ title, value, unit, className = '' }) {
  return (
    <Factor
      label={title}
      value={value}
      unit={unit}
      theme="cyan"
      className={`${prefix}-center-factor ${className}`}
    />
  );
}

function SimpleMetricCard({ title, value, unit, spark }) {
  return (
    <CardShell>
      <Image src={baseGlow} wrapperClassName={`${prefix}-base-glow`} width={187} height={163} alt="" />
      <CenterFactor title={title} value={value} unit={unit} className={`${prefix}-simple-factor`} />
      <Image src={spark} wrapperClassName={`${prefix}-spark`} width={171} height={50} alt="" />
    </CardShell>
  );
}

function DoubleMetricCard({ totalWaterSupply, totalWaterSupplyDeal }) {
  return (
    <CardShell>
      <CenterFactor
        title="今日供水量"
        value={totalWaterSupply}
        unit="万吨"
        className={`${prefix}-double-factor-top`}
      />
      <Image src={midLine} wrapperClassName={`${prefix}-mid-line`} width={159} height={29} alt="" />
      <CenterFactor
        title="设计能力"
        value={totalWaterSupplyDeal}
        unit="万吨/日"
        className={`${prefix}-double-factor-bottom`}
      />
      <Image src={sparkOrange} wrapperClassName={`${prefix}-spark`} width={171} height={50} alt="" />
    </CardShell>
  );
}

function WaterQualityCard({ title, data }) {
  return (
    <CardShell className={`${prefix}-quality-card`}>
      <Image src={qualityWave} wrapperClassName={`${prefix}-quality-wave`} width={186} height={84} alt="" />
      <div className={`${prefix}-quality-title-bar`}>
        <div className={`${prefix}-quality-title-line`} />
        <Text text={title} className={`${prefix}-quality-title`} />
      </div>
      <div className={`${prefix}-quality-top`}>
        <CenterFactor
          title="PH"
          value={data.ph.value}
          unit={data.ph.unit}
          className={`${prefix}-quality-factor ${prefix}-quality-factor-0`}
        />
        <CenterFactor
          title="浊度"
          value={data.turbidity.value}
          unit={data.turbidity.unit}
          className={`${prefix}-quality-factor ${prefix}-quality-factor-1`}
        />
      </div>
      <Image
        src={midLine}
        wrapperClassName={`${prefix}-mid-line ${prefix}-quality-mid-line`}
        width={159}
        height={29}
        alt=""
      />
      <CenterFactor
        title="余氯"
        value={data.residualChlorine.value}
        unit={data.residualChlorine.unit}
        className={`${prefix}-quality-bottom-factor`}
      />
    </CardShell>
  );
}

export default function WaterworksStatistics() {
  const [data, setData] = useState(DEFAULT_DATA);

  useEffect(() => {
    let active = true;

    async function loadData() {
      const nextData = await fetchProductionOverviewData();

      if (active) {
        setData(nextData);
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className={prefix}>
      <div className={`${prefix}-title-wrap`}>
        <div className={`${prefix}-custom-title`}>
          <Image
            src={topTitleBg}
            wrapperClassName={`${prefix}-custom-title-bg`}
            width={420}
            height={32}
            alt=""
          />
          <div className={`${prefix}-custom-title-main`}>
            <Image
              src={topTitleIcon}
              wrapperClassName={`${prefix}-custom-title-icon`}
              width={15.116}
              height={12}
              alt=""
            />
            <Text text={data.title} className={`${prefix}-custom-title-text`} />
            <Image
              src={topTitleIcon}
              wrapperClassName={`${prefix}-custom-title-icon ${prefix}-custom-title-icon-right`}
              width={15.116}
              height={12}
              alt=""
            />
          </div>
          <div className={`${prefix}-custom-title-line`} />
        </div>
      </div>

      <div className={`${prefix}-row`}>
        <SimpleMetricCard title="总负荷率" value={data.loadRatio} unit="%" spark={sparkBlue} />
        <SimpleMetricCard title="清水池液位" value="2.3" unit="m" spark={sparkGreen} />
        <DoubleMetricCard
          totalWaterSupply={data.totalWaterSupply}
          totalWaterSupplyDeal={data.totalWaterSupplyDeal}
        />
      </div>

      <div className={`${prefix}-row ${prefix}-row-bottom`}>
        <SimpleMetricCard
          title="出水压力"
          value={data.outPressure.value}
          unit={data.outPressure.unit}
          spark={sparkBlue}
        />
        <WaterQualityCard title="进水水质" data={data.inQuality} />
        <WaterQualityCard title="出水水质" data={data.outQuality} />
      </div>
    </div>
  );
}

