import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { useOutletContext } from 'umi';
import { Wrap } from '@vtx/co';
import { SpecialTopicTabs, TopNavButton } from '@vtx/ui';
import {
  AlarmRecord,
  AIMoudlePanel,
  prepareDispatchOrder,
  PressurePointOverviewList,
  VideoMonitor,
  WaterworksStatistics,
} from '@vtx/se';
import CockpitModal from '@/pages/cockpit/Modal';
import Overview, { leftPlaceholder as overviewLeft } from './Overview';
import Production, {
  PRODUCTION_VIEW_TABS,
  ProductionDispatchBackButton,
  ProductionDispatchButton,
  rightPlaceholder as productionRight,
} from './Production';
import ProductionDispatch from './Production/Dispatch';
import TransmissionDistribution, {
  TRANSMISSION_TOPIC_TABS,
  TransmissionDistributionLeftPanel,
  rightPlaceholder as transmissionRight,
} from './TransmissionDistribution';
import './index.less';

const prefix = 'water-supply-dispatch';

const CENTER_TABS = [
  { key: 'overview', label: '总览' },
  { key: 'production', label: '生产' },
  { key: 'transmissionDistribution', label: '输配' },
];

const TAB_PANELS = {
  overview: {
    Component: Overview,
    left: overviewLeft,
  },
  production: {
    Component: Production,
    right: productionRight,
  },
  transmissionDistribution: {
    Component: TransmissionDistribution,
    right: transmissionRight,
  },
};

export default function WaterSupplyDispatch() {
  const { setHideBottomNav } = useOutletContext() || {};
  const [centerTab, setCenterTab] = useState('overview');
  const [productionView, setProductionView] = useState(PRODUCTION_VIEW_TABS[0].key);
  const [productionDispatchOpen, setProductionDispatchOpen] = useState(false);
  const [transmissionTopic, setTransmissionTopic] = useState('pressure');
  const [layerToggleHost, setLayerToggleHost] = useState(null);
  const [dispatchMap, setDispatchMap] = useState(null);
  const [modalInfo, setModalInfo] = useState({
    visible: false,
    modalType: '',
    title: '',
  });

  const handleLayerToggleHostRef = useCallback((node) => {
    setLayerToggleHost(node);
  }, []);

  const distribute = useCallback(async (item) => {
    const params = await prepareDispatchOrder(item);
    if (!params) {
      message.error('缺少报警信息，无法派单');
      return;
    }

    setModalInfo({
      visible: true,
      title: '工单上报',
      modalType: 'dispatchOrder',
      ...params,
    });
  }, []);

  useEffect(() => {
    setHideBottomNav?.(productionDispatchOpen);

    return () => {
      setHideBottomNav?.(false);
    };
  }, [productionDispatchOpen, setHideBottomNav]);

  const { Component: ActivePanel, left, right } = useMemo(
    () => TAB_PANELS[centerTab] || TAB_PANELS.overview,
    [centerTab],
  );

  const leftContent =
    centerTab === 'production' && productionDispatchOpen
      ? (
        <PressurePointOverviewList
          className="water-supply-dispatch-production-dispatch-left"
        />
      )
      : centerTab === 'production'
        ? productionView === 'video'
          ? <VideoMonitor />
          : <WaterworksStatistics />
        : centerTab === 'transmissionDistribution'
          ? <TransmissionDistributionLeftPanel topic={transmissionTopic} />
          : left;

  const rightContent =
    centerTab === 'production' && productionDispatchOpen
      ? (
        <AlarmRecord
          distribute={distribute}
          className="water-supply-dispatch-production-dispatch-right"
        />
      )
      : centerTab === 'overview'
        ? <AlarmRecord distribute={distribute} />
        : right;

  return (
    <div className={prefix}>
      <div className={`${prefix}-center`}>
        {!(centerTab === 'production' && productionDispatchOpen) ? (
          <div className={`${prefix}-tabs`}>
            {CENTER_TABS.map((item) => (
              <TopNavButton
                key={item.key}
                label={item.label}
                active={centerTab === item.key}
                onClick={() => {
                  setCenterTab(item.key);
                  setProductionDispatchOpen(false);
                }}
              />
            ))}
          </div>
        ) : null}
        <div className={`${prefix}-panel`}>
          {centerTab === 'production' && productionDispatchOpen ? (
            <ProductionDispatch
              layerToggleContainer={layerToggleHost}
              detailModalContainer={layerToggleHost}
            />
          ) : (
            <ActivePanel
              productionView={productionView}
              onProductionViewChange={setProductionView}
              topic={transmissionTopic}
              layerToggleContainer={layerToggleHost}
              detailModalContainer={layerToggleHost}
              onCreatedMap={setDispatchMap}
            />
          )}
        </div>
      </div>

      <div ref={handleLayerToggleHostRef} className={`${prefix}-layers`} />

      {centerTab === 'transmissionDistribution' ? (
        <SpecialTopicTabs
          className={`${prefix}-topic-tabs`}
          items={TRANSMISSION_TOPIC_TABS}
          value={transmissionTopic}
          onChange={setTransmissionTopic}
        />
      ) : null}

      <Wrap className={`${prefix}-left`} placement="left">
        {leftContent}
      </Wrap>

      <Wrap className={`${prefix}-right`} placement="right">
        {rightContent}
      </Wrap>

      {centerTab === 'production' && productionDispatchOpen ? (
        <ProductionDispatchBackButton
          onClick={() => {
            setProductionDispatchOpen(false);
          }}
        />
      ) : null}

      {centerTab === 'production' && !productionDispatchOpen ? (
        <ProductionDispatchButton onClick={() => setProductionDispatchOpen(true)} />
      ) : null}

      {centerTab === 'transmissionDistribution' ? (
        <div className={`${prefix}-ai-moudle`}>
          <AIMoudlePanel map={dispatchMap} />
        </div>
      ) : null}

      {modalInfo.visible ? (
        <div className={`${prefix}-modal`}>
          <CockpitModal
            {...modalInfo}
            onCancel={() => {
              setModalInfo({ visible: false });
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
