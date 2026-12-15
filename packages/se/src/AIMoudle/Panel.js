import React, { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import {
  fetchDetonationPointAnalysis,
  fetchFacilityById,
  fetchPipiBurstAlarmById,
  fetchPipiBurstAlarmList,
} from '../service/service';
import AIMoudleAnalyze from './Analyze';
import AIMoudleDetail from './Detail';
import RobotMascot from './components/RobotMascot';
import AIMoudleList from './List';
import {
  buildDetailViewData,
  fetchBurstAlarmChartData,
  normalizeAnalyzeValves,
  normalizeBurstAlarmListItems,
  resolveBurstAlarmFacilityId,
  resolveDetonationAnalysisFromAlarm,
  resolveDetonationLocateCode,
} from './logic';
import { clearMapAnalyzeState, locateFeatureOnMap } from './mapAnalyze';
import './Panel.less';

const prefix = 'se-ai-moudle-flow';

export default function AIMoudlePanel(props) {
  const {
    listParams,
    className,
    map,
    onClose,
    onValveClick,
    ...otherProps
  } = props;

  const [panelOpen, setPanelOpen] = useState(false);
  const [view, setView] = useState('list');
  const [listItems, setListItems] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [detailData, setDetailData] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [valves, setValves] = useState([]);
  const [expandValves, setExpandValves] = useState([]);
  const [selectedValveCode, setSelectedValveCode] = useState('');
  const [analyzeLoading, setAnalyzeLoading] = useState(false);
  const [expandLoading, setExpandLoading] = useState(false);

  const loadList = useCallback(async (params) => {
    setListLoading(true);

    try {
      const rows = await fetchPipiBurstAlarmList({
        onAlarm: true,
        ...params,
      });
      const nextItems = normalizeBurstAlarmListItems(rows);
      setListItems(nextItems);
    } catch (error) {
      setListItems([]);
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    loadList(listParams);
  }, [listParams, loadList]);

  const handleItemClick = useCallback(async (item) => {
    setSelectedItem(item);
    setView('detail');
    setDetailLoading(true);
    setDetailData(buildDetailViewData(item));

    let detailRow = item?.raw;

    try {
      if (item?.raw?.id) {
        const fetchedDetail = await fetchPipiBurstAlarmById(item.raw.id);
        if (fetchedDetail) {
          detailRow = fetchedDetail;
        }
      }

      const facilityId = resolveBurstAlarmFacilityId(detailRow);
      const [facility, chartView] = await Promise.all([
        facilityId ? fetchFacilityById(facilityId) : null,
        fetchBurstAlarmChartData(detailRow),
      ]);
      const baseDetail = buildDetailViewData({ ...item, raw: detailRow }, { facility });
      setDetailData({
        ...baseDetail,
        ...chartView,
      });
    } catch (error) {
      if (detailRow) {
        setDetailData(buildDetailViewData({ ...item, raw: detailRow }));
      }
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const loadAnalyzeValves = useCallback(async (analysisParams) => {
    if (!analysisParams) {
      setValves([]);
      return;
    }

    setAnalyzeLoading(true);
    setExpandValves([]);
    setSelectedValveCode('');

    try {
      const rows = await fetchDetonationPointAnalysis(analysisParams);
      const nextValves = normalizeAnalyzeValves(rows);
      setValves(nextValves);

      if (!nextValves.length) {
        message.warning('暂无需要关闭的阀门数据');
        return;
      }

      const firstValveCode = nextValves[0]?.id;
      if (map && firstValveCode) {
        await locateFeatureOnMap(map, firstValveCode);
      }
    } catch (error) {
      setValves([]);
    } finally {
      setAnalyzeLoading(false);
    }
  }, [map]);

  const handleAnalyze = useCallback(async () => {
    const analysisParams = resolveDetonationAnalysisFromAlarm(selectedItem);

    if (!analysisParams) {
      message.warning('暂无可用压力点，无法进行关阀分析');
      return;
    }

    setView('analyze');

    const locateCode = resolveDetonationLocateCode(analysisParams);
    if (map && locateCode) {
      await locateFeatureOnMap(map, locateCode);
    }

    loadAnalyzeValves(analysisParams);
  }, [loadAnalyzeValves, map, selectedItem]);

  const handleExpand = useCallback(async () => {
    if (!selectedValveCode) {
      message.warning('请先在需要关闭阀门列表中选择失效阀门');
      return;
    }

    setExpandLoading(true);

    try {
      const rows = await fetchDetonationPointAnalysis({
        pointCode: selectedValveCode,
        expand: true,
      });
      const nextExpandValves = normalizeAnalyzeValves(rows);

      if (!nextExpandValves.length) {
        message.warning('暂无数据');
        setExpandValves([]);
        return;
      }

      setExpandValves(nextExpandValves);
    } catch (error) {
      setExpandValves([]);
    } finally {
      setExpandLoading(false);
    }
  }, [selectedValveCode]);

  const handleValveToggle = useCallback(async (valve) => {
    const nextCode = valve?.id;
    if (!nextCode) {
      return;
    }

    setSelectedValveCode(nextCode);
    setValves((prev) =>
      prev.map((item) => ({
        ...item,
        selected: item.id === nextCode,
      })),
    );

    if (map) {
      await locateFeatureOnMap(map, nextCode);
    }

    onValveClick?.(valve);
  }, [map, onValveClick]);

  const handleExpandValveClick = useCallback(async (valve) => {
    const code = valve?.id;
    if (!code) {
      return;
    }

    if (map) {
      await locateFeatureOnMap(map, code);
    }
  }, [map]);

  const handlePanelClose = useCallback(() => {
    setPanelOpen(false);
    setView('list');
    setSelectedItem(null);
    setDetailData(null);
    setValves([]);
    setExpandValves([]);
    setSelectedValveCode('');
    clearMapAnalyzeState(map);
    onClose?.();
  }, [map, onClose]);

  if (!panelOpen) {
    return (
      <div
        className={[prefix, `${prefix}--launcher`, className].filter(Boolean).join(' ')}
        {...otherProps}
      >
        <div className={`${prefix}-anchor`}>
          <RobotMascot variant="launcher" clickable onClick={() => setPanelOpen(true)} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={[prefix, `${prefix}--open`, className].filter(Boolean).join(' ')}
      {...otherProps}
    >
      <div className={`${prefix}-anchor`}>
        <div className={`${prefix}-panel-wrap`}>
          {view === 'list' ? (
            <AIMoudleList
              items={listItems}
              loading={listLoading}
              onClose={handlePanelClose}
              onItemClick={handleItemClick}
            />
          ) : null}

          {view === 'detail' && detailData ? (
            <AIMoudleDetail
              card={detailData.card}
              infoRows={detailData.infoRows}
              chartData={detailData.chartData}
              chartLegend={detailData.chartLegend}
              chartColors={detailData.chartColors}
              chartTitle={detailData.chartTitle}
              yAxisName={detailData.yAxisName}
              chartUnit={detailData.chartUnit}
              chartLoading={detailLoading}
              summaryParts={detailData.summaryParts}
              onBack={() => {
                setDetailData(null);
                setView('list');
              }}
              onAnalyze={handleAnalyze}
            />
          ) : null}

          {view === 'analyze' ? (
            <AIMoudleAnalyze
              loading={analyzeLoading}
              valves={valves}
              expandValves={expandValves}
              expandLoading={expandLoading}
              onBack={() => {
                clearMapAnalyzeState(map);
                setView('detail');
              }}
              onExpand={handleExpand}
              onValveToggle={handleValveToggle}
              onExpandValveClick={handleExpandValveClick}
            />
          ) : null}
        </div>
        <div className={`${prefix}-robot-slot`} aria-hidden />
      </div>
    </div>
  );
}
