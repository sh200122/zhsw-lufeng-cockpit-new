import React, { useEffect, useState } from 'react';
import { SystemMoudle, AIMoudle, CloueTitle, Factor } from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import { fetchThemeLibraryMetrics } from '@vtx/se';
import dataAssetCenter from '../mock';import centerCloud from '../assets/cloud.png';
import aiOrb from '../assets/aiOrb.png';
import aiCenterBg from '../assets/AICenterBg.webm';
import aiBg from '../assets/AIBG.webm';
import centerCircleBg from '../assets/AICenterCircleBg.png';
import aiCalmBg from '../assets/AICalmBg.png';
import aiBottomWave from '../assets/AIBottomWave.png';
import arrowImg from '../assets/arrow.png';
import ztScrollBg from '../assets/ZTScrollBG.png';
import ztBg from '../assets/ZTBG.png';
import ztLeft from '../assets/ZTLeft.png';
import ztRight from '../assets/ZTRight.png';
import ztDiagram from '../assets/Group1321322583.png';
import ztDiagramVector from '../assets/Vector5632.png';
import yellowArrow from '../assets/YellowArrow.png';
import './index.less';

const prefix = 'data-asset-main-visual';
const THEME_ARROW_ITEMS = [
  { key: 'arrow-1', left: 353.26, top: 97, rotate: '45deg' },
  { key: 'arrow-2', left: 412.26, top: 60, rotate: '45deg' },
  { key: 'arrow-3', left: 446.26, top: 114.12, rotate: '317deg' },
  { key: 'arrow-4', left: 506.26, top: 115, rotate: '35deg' },
  { key: 'arrow-5', left: 635.26, top: 121, rotate: '-27deg' },
];

function buildInitialThemeValues(leftStats, rightStats) {
  return [...leftStats, ...rightStats].reduce((acc, item) => {
    acc[item.field] = '-';
    return acc;
  }, {});
}

export default function MainVisual() {
  const {    applicationTitle,
    cloudPlatform,
    aiEmpower,
    leftModules,
    rightModules,
    cloudPlatformTab,
    centerOrb,
    centerVisualBg,
    centerCircleBg: centerCircleBgLayout,
    aiSection,
    aiEmpowerTab,
    aiCenter,
    aiArrow,
    aiCalmBg: aiCalmBgLayout,
    aiBottomWave: aiBottomWaveLayout,
    aiModules,
    themeLibraryTitle,
    themeSection,
    themeScrollBg,
    themeLeft,
    themeRight,
    themeDiagram,
    themeTitle,
    themeLeftStats,
    themeRightStats,
  } = dataAssetCenter;

  const [themeValues, setThemeValues] = useState(() =>
    buildInitialThemeValues(themeLeftStats, themeRightStats),
  );

  useEffect(() => {
    let cancelled = false;

    async function loadThemeMetrics() {
      const metrics = await fetchThemeLibraryMetrics();

      if (cancelled) {
        return;
      }

      setThemeValues(metrics);
    }

    loadThemeMetrics();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={prefix}>
      <video
        className={`${prefix}-center-visual-bg`}
        src={aiCenterBg}
        autoPlay
        loop
        muted
        playsInline
        style={{
          left: centerVisualBg.x,
          top: centerVisualBg.y,
          width: centerVisualBg.width,
          height: centerVisualBg.height,
        }}
      />

      <Image
        src={centerCircleBg}
        alt=""
        wrapperClassName={`${prefix}-center-circle-bg`}
        width={centerCircleBgLayout.width}
        height={centerCircleBgLayout.height}
        wrapperStyle={{
          left: centerCircleBgLayout.x,
          top: centerCircleBgLayout.y,
        }}
      />

      <Text
        text={applicationTitle}
        className={`${prefix}-app-title`}
      />

      {leftModules.map((item) => (
        <SystemMoudle
          key={item.lines.join('')}
          className={`${prefix}-system-module`}
          size={item.size}
          lines={item.lines}
          style={{ left: item.x, top: item.y }}
        />
      ))}

      {rightModules.map((item) => (
        <SystemMoudle
          key={item.lines.join('')}
          className={`${prefix}-system-module`}
          size={item.size}
          lines={item.lines}
          style={{ left: item.x, top: item.y }}
        />
      ))}

      <CloueTitle
        title={cloudPlatform}
        className={`${prefix}-cloud-title`}
        style={{ left: cloudPlatformTab.x, top: cloudPlatformTab.y }}
      />

      <Image
        src={centerCloud}
        alt=""
        wrapperClassName={`${prefix}-center-cloud`}
        width={centerOrb.width}
        height={centerOrb.height}
        wrapperStyle={{ left: centerOrb.x, top: centerOrb.y }}
      />

      <div
        className={`${prefix}-ai`}
        style={{
          left: aiSection.x,
          top: aiSection.y,
          width: aiSection.width,
          height: aiSection.height,
        }}
      >
        <Image
          src={arrowImg}
          alt=""
          wrapperClassName={`${prefix}-ai-arrow`}
          width={aiArrow.width}
          height={aiArrow.height}
          wrapperStyle={{ left: aiArrow.x, top: aiArrow.y }}
        />
        <div
          className={`${prefix}-ai-center`}
          style={{
            left: aiCenter.x,
            top: aiCenter.y,
            width: aiCenter.width,
            height: aiCenter.height,
          }}
        >
          <div className={`${prefix}-ai-center-bg`}>
            <video
              className={`${prefix}-ai-center-bg-video`}
              src={aiBg}
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
          <Image
            src={aiOrb}
            alt=""
            wrapperClassName={`${prefix}-ai-center-orb`}
            width={aiCenter.orb.width}
            height={aiCenter.orb.height}
            wrapperStyle={{ left: aiCenter.orb.x, top: aiCenter.orb.y }}
          />
        </div>
        <Image
          src={aiCalmBg}
          alt=""
          wrapperClassName={`${prefix}-ai-calm-bg`}
          width={aiCalmBgLayout.width}
          height={aiCalmBgLayout.height}
          wrapperStyle={{ left: aiCalmBgLayout.x, top: aiCalmBgLayout.y }}
        />
        <Image
          src={aiBottomWave}
          alt=""
          wrapperClassName={`${prefix}-ai-bottom-wave`}
          width={aiBottomWaveLayout.width}
          height={aiBottomWaveLayout.height}
        />
        {aiModules.map((item) => (
          <AIMoudle
            key={item.label}
            className={`${prefix}-ai-module`}
            label={item.label}
            style={{ left: item.x, top: item.y }}
          />
        ))}
      </div>

      <CloueTitle
        title={aiEmpower}
        className={`${prefix}-cloud-title`}
        style={{ left: aiEmpowerTab.x, top: aiEmpowerTab.y }}
      />

      <div
        className={`${prefix}-theme`}
        style={{
          left: themeSection.x,
          top: themeSection.y,
          width: themeSection.width,
          height: themeSection.height,
        }}
      >
        <Image
          src={ztScrollBg}
          alt=""
          wrapperClassName={`${prefix}-theme-scroll-bg`}
          width={themeScrollBg.width}
          height={themeScrollBg.height}
          wrapperStyle={{ left: themeScrollBg.x, top: themeScrollBg.y }}
        />
        <Image
          src={ztBg}
          alt=""
          wrapperClassName={`${prefix}-theme-bg`}
          width={themeScrollBg.width}
          height={themeScrollBg.height}
          wrapperStyle={{ left: themeScrollBg.x, top: themeScrollBg.y }}
        />
        <Image
          src={ztLeft}
          alt=""
          wrapperClassName={`${prefix}-theme-left`}
          width={themeLeft.width}
          height={themeLeft.height}
          wrapperStyle={{ left: themeLeft.x, top: themeLeft.y }}
        />
        <Image
          src={ztRight}
          alt=""
          wrapperClassName={`${prefix}-theme-right`}
          width={themeRight.width}
          height={themeRight.height}
          wrapperStyle={{ left: themeRight.x, top: themeRight.y }}
        />
        <div
          className={`${prefix}-theme-diagram-wrap`}
          style={{ left: themeDiagram.x, top: themeDiagram.y, width: themeDiagram.width, height: themeDiagram.height }}
        >
          <Image
            src={ztDiagram}
            alt=""
            wrapperClassName={`${prefix}-theme-diagram`}
            width={410}
            height={112}
            wrapperStyle={{ left: 0, top: 0 }}
          />
          <Image
            src={ztDiagramVector}
            alt=""
            wrapperClassName={`${prefix}-theme-diagram-vector`}
            width={54}
            height={41}
            wrapperStyle={{ left: 130, top: 68 }}
          />
        </div>
        {THEME_ARROW_ITEMS.map((item) => (
          <Image
            key={item.key}
            src={yellowArrow}
            alt=""
            wrapperClassName={`${prefix}-theme-arrow`}
            width={26.05}
            height={23.12}
            wrapperStyle={{ left: item.left, top: item.top, transform: `rotate(${item.rotate})` }}
          />
        ))}
        <Text
          text={themeLibraryTitle}
          className={`${prefix}-theme-title`}
          style={{ top: themeTitle.y }}
        />
        {themeLeftStats.map((item) => (
          <Factor
            key={item.label}
            className={`${prefix}-theme-stat`}
            theme="green"
            label={item.label}
            value={themeValues[item.field]}
            unit={item.unit}
            style={{ left: item.x, top: item.y }}
          />
        ))}
        {themeRightStats.map((item) => (
          <Factor
            key={item.label}
            className={`${prefix}-theme-stat`}
            theme="green"
            label={item.label}
            value={themeValues[item.field]}
            unit={item.unit}
            style={{ left: item.x, top: item.y }}
          />
        ))}
      </div>
    </div>
  );
}
