import dayjs from 'dayjs';
import { getVtxToken } from '@vtx/utils';
import http from '../utils/request';
import {
  aggregateTrendSeries,
  getTrendSeriesQueryParams,
  getWaterInfoQueryParams,
  resolveTrendUnit,
} from '../WaterSupplyStatistics/logic';
import { buildAlarmRecordQueryParams, buildDispatchOrderQuery, generateCaseReportId } from '../AlarmRecordPanel/logic';
import {
  buildProductionOverviewData,
  getProductionWaterInfoQueryParams,
  resolveFirstFacility,
} from '../ProductionOverviewCards/logic';
import { buildDataOverviewItems } from '../DataOverviewPanel/logic';
import { buildPressurePointOverviewData } from '../PressurePointOverview/logic';
import {
  buildOverviewWaterVolumeMetrics,
  buildOverviewWaterVolumeBoardTrendData,
  buildOverviewWaterVolumePredictionData,
  buildOverviewWaterVolumeRealtimeTrendData,
  getOverviewWaterVolumePredictionQueryParams,
  getOverviewWaterVolumeTrendQueryParams,
} from '../OverviewWaterVolume/logic';
import {
  getOutletPressureTrendQueryParams,
  getOutletPressureTrendRangeConfigQueryParams,
  normalizeOutletPressureTrendSeries,
  resolveOutletPressureFacilityId,
  resolveOutletPressureRangeConfig,
} from '../OutletPressureTrend/logic';
import {
  getWaterVolumeTrendQueryParams,
  normalizeWaterVolumeTrendSeries,
} from '../WaterVolumeTrend/logic';
import {
  buildWaterTotalInfoItemsFromStatistics,
  buildWaterTotalInfoQueryBodies,
  formatAnalysisMonth,
} from '../WaterTotalInfo/logic';
import {
  buildUserWaterUsageTrendsRequestBody,
} from '../UserWaterUsageTrends/logic';
import {
  buildUserWaterReliefReportPageRequest,
  normalizeUserWaterReliefReportRows,
} from '../UserWaterReliefReportModal/logic';
import {
  buildPartitionHealthReasonsHealthLevelRankingQuery,
  buildPartitionHealthReasonsModelMonthQuery,
  buildPartitionHealthReasonsPartitionQuery,
  resolvePartitionHealthReasonsMonth,
} from '../PartitionHealthReasons/logic';
import {
  normalizePartitionOverviewLevelSelectOptions,
} from '../LeakageReasonInvestigationModal/logic';
import {
  USER_BEHAVIOR_PROFILE_PANEL_USER_CODE,
} from '../UserBehaviorProfilePanel/logic';
import {
  buildWorkOrderAnalysisQuery,
  WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
  WORK_ORDER_ANALYSIS_DEFAULT_MONTH,
  formatWorkOrderAnalysisDate,
  buildWorkOrderAnalysisProgressViewModel,
  buildWorkOrderAnalysisSourceViewModel,
} from '../WorkOrderAnalysis/logic';
import {
  normalizeCustomerOrderOverviewData,
} from '../CustomerOrderOverview/logic';
import {
  buildBusinessPerformanceModelFromBenefitStatistics,
  BUSINESS_PERFORMANCE_BENEFIT_STATISTICS_URL,
} from '../BusinessPerformance/logic';
import {
  DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
  normalizeWorkOrderTrackingPage,
} from '../WorkOrderTracking/logic';
import {
  buildLeakageControlWorkModelFromApi,
  buildLeakageControlWorkOrderPageQuery,
  buildLeakageControlWorkStatisticsQuery,
  DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE,
  normalizeLeakageControlWorkOrderPage,
} from '../LeakageControlWork/logic';
import {
  buildLeakageControlModelFromSummary,
  buildLeakageControlSummaryQuery,
} from '../LeakageControl/logic';
import {
  normalizeWorkOrderAcceptanceDetail,
} from '../WorkOrderAcceptance/logic';
import {
  getRealtimeMonitoringChartRange,
  normalizeRealtimeMonitoringData,
  REALTIME_MONITORING_CODES,
  REALTIME_MONITORING_FACILITY_ID,
} from '../RealtimeMonitoring/logic';
import {
  resolveUserProfileBasicInforSource,
  USER_PROFILE_BASIC_INFOR_USER_IDS,
} from '../UserProfileBasicInfor/logic';
import { buildUserbaseData } from '../Userbase/logic';
import {
  DEVICE_VALUES_API,
  normalizeDeviceValuesList,
} from '../CSMap/utils/deviceValues';

const PLACEHOLDER = '-';
const WORK_ORDER_PAGE_URL = '/cloud/zhsw-lufeng/api/workOrder/page';
const WORK_ORDER_DETAIL_URL = '/cloud/zhsw-lufeng/api/workOrder/getById';
const CUSTOMER_ORDER_OVERVIEW_URL = '/cloud/zhsw-lufeng/api/workOrder/customerOrderOverview';
const LEAKAGE_CONTROL_SUMMARY_URL = '/cloud/zhsw-lufeng/api/partitionedData/leakRateSummary';
const WORK_ORDER_SOURCE_ANALYSIS_URL = '/cloud/zhsw-lufeng/api/workOrder/sourceAnalysis';
const WORK_ORDER_HIGH_FREQUENCY_ANALYSIS_URL = '/cloud/zhsw-lufeng/api/workOrder/highFrequencyAnalysis';
const LEAKAGE_CONTROL_WORK_STATISTICS_URL = '/cloud/zhsw-lufeng/repairRecord/statistics';
const LEAKAGE_CONTROL_WORK_ORDER_PAGE_URL = '/cloud/zhxt/case/info/history/page';

export async function fetchTotalStorageCapacity() {
  const res = await http.get('/cloud/zhsw-jcss/api/waterSource/page', {
    body: { page: 0, size: 10 },
  });

  const rows = res?.data?.rows;
  if (!Array.isArray(rows) || rows.length === 0) {
    return PLACEHOLDER;
  }

  const sum = rows.reduce((acc, row) => {
    const val = Number(row?.totalStorageCapacity);
    return acc + (Number.isFinite(val) ? val : 0);
  }, 0);

  return Number.isFinite(sum) ? sum : PLACEHOLDER;
}

export async function fetchRawWaterLineLength() {
  const res = await http.get('/cloud/zhsw-jcss/api/rawWaterLine/getLineAnalyze', {
    body: { types: 5 },
  });

  const lineLength = res?.data?.lineLength;
  if (lineLength === null || lineLength === undefined || lineLength === '') {
    return PLACEHOLDER;
  }

  const num = Number(lineLength);
  return Number.isFinite(num) ? num : PLACEHOLDER;
}

function parseApiNumber(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : PLACEHOLDER;
}

function getResponseDataList(res) {
  const rows = res?.data;
  return Array.isArray(rows) ? rows : [];
}

const INDICATOR_QUERY_URL =
  '/cloud/sjzt-reborn/api/v101/indicator/indicatorRecord/queryIndicatorFormBySummary';

const INDICATOR_DIVISION_OBJECT_KEYS = [
  '1970303602463879170',
  '1970303783955607553',
  '1970303960246398977',
  '1970303169460711425',
  '1970303850636652546',
  '1970303999685439490',
  'acf107594a2241f4a1df21b56927058b',
  '1970303519450214401',
  '1970303450932064257',
  '1970297865142546433',
  '1970303563448463362',
  '1970303373039644673',
  '1970303695795531778',
  '1970303904453767170',
  '1970303736278953986',
];

function buildIndicatorQueryBody(formKey, indicatorKeys) {
  return {
    formKey,
    startTime: '',
    endTime: '',
    dimensionConditions: [
      {
        dimensionKey: 'indicator_dimension_division',
        dimensionObjectKeys: INDICATOR_DIVISION_OBJECT_KEYS,
      },
    ],
    indicatorKeys,
    summaryTimePeriod: 'NONE',
    summaryDimensionKeys: ['indicator_dimension_division'],
  };
}

async function queryIndicatorFormBySummary(formKey, indicatorKeys) {
  const res = await http.postJson(INDICATOR_QUERY_URL, {
    body: buildIndicatorQueryBody(formKey, indicatorKeys),
  });

  const rows = res?.data;
  if (!Array.isArray(rows) || rows.length === 0) {
    return null;
  }

  return rows;
}

function sumIndicatorField(rows, field) {
  const sum = rows.reduce((acc, row) => {
    const val = Number(row?.[field]);
    return acc + (Number.isFinite(val) ? val : 0);
  }, 0);

  return Number.isFinite(sum) ? sum : PLACEHOLDER;
}

export async function fetchWaterSupplyPlantTotal() {
  const res = await http.get('/cloud/zhsw-jcss/api/waterSupplyPlant/page', {
    body: { page: 0, size: 10 },
  });

  return parseApiNumber(res?.data?.total);
}

export async function fetchLeakageControlWorkOrderPage(params = {}) {
  const {
    tenantId = getVtxToken('tenantId'),
    userId = getVtxToken('userId'),
    page = 0,
    size = DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE,
    ...queryParams
  } = params;
  const headers = {
    ...(tenantId ? { tenantId } : null),
    ...(userId ? { userId } : null),
  };
  const res = await http.get(LEAKAGE_CONTROL_WORK_ORDER_PAGE_URL, {
    body: buildLeakageControlWorkOrderPageQuery({
      ...queryParams,
      page,
      size,
    }),
    headers,
  }).catch(() => undefined);

  return normalizeLeakageControlWorkOrderPage(res?.data, { page, size });
}

async function fetchAllLeakageControlWorkOrderRows(params = {}) {
  const pageSize = params.size ?? DEFAULT_LEAKAGE_CONTROL_WORK_PAGE_SIZE;
  let page = 0;
  const allRows = [];
  let total = Number.POSITIVE_INFINITY;

  while (allRows.length < total) {
    const pageData = await fetchLeakageControlWorkOrderPage({
      ...params,
      page,
      size: pageSize,
    });
    const rows = Array.isArray(pageData?.rows) ? pageData.rows : [];

    if (!rows.length) {
      break;
    }

    allRows.push(...rows);
    total = Number.isFinite(Number(pageData?.total)) ? Number(pageData.total) : allRows.length;

    if (allRows.length >= total || rows.length < pageSize) {
      break;
    }

    page += 1;
  }

  return allRows;
}

export async function fetchLeakageControlWorkModel(params = {}) {
  const {
    tenantId = getVtxToken('tenantId'),
    userId = getVtxToken('userId'),
    ...queryParams
  } = params;
  const headers = {
    ...(tenantId ? { tenantId } : null),
    ...(userId ? { userId } : null),
  };

  const [statisticsRes, workOrderRows] = await Promise.all([
    http.get(LEAKAGE_CONTROL_WORK_STATISTICS_URL, {
      body: buildLeakageControlWorkStatisticsQuery(queryParams),
      headers,
    }).catch(() => undefined),
    fetchAllLeakageControlWorkOrderRows({
      ...queryParams,
      tenantId,
      userId,
    }),
  ]);

  return buildLeakageControlWorkModelFromApi({
    statistics: statisticsRes?.data,
    workOrderRows,
  });
}

export async function fetchLeakageControlModel(params = {}) {
  const {
    tenantId = getVtxToken('tenantId'),
    userId = getVtxToken('userId'),
    ...queryParams
  } = params;
  const headers = {
    ...(tenantId ? { tenantId } : null),
    ...(userId ? { userId } : null),
  };
  const res = await http.get(LEAKAGE_CONTROL_SUMMARY_URL, {
    body: buildLeakageControlSummaryQuery(queryParams),
    headers,
  }).catch(() => undefined);

  return buildLeakageControlModelFromSummary(res?.data);
}

export async function fetchPumpStationTotal() {
  const res = await http.get('/cloud/zhsw-jcss/api/pumpStation/page', {
    body: { page: 0, size: 10 },
  });

  return parseApiNumber(res?.data?.total);
}

export async function fetchWaterSupplyLineAnalyze() {
  const res = await http.get('/cloud/zhsw-jcss/api/waterSupply/line/getLineAnalyze', {
    body: { type: 4 },
  });

  return {
    count: parseApiNumber(res?.data?.count),
    lineLength: parseApiNumber(res?.data?.lineLength),
  };
}

export async function fetchTotalWaterSupplyDeal() {
  const res = await http.get('/cloud/zhsw-gsfw/api/waterWorks/waterInfo');

  return parseApiNumber(res?.data?.totalWaterSupplyDeal);
}

export async function fetchWaterSupplyStatisticsBase(period = 'day') {
  const res = await http.get('/cloud/zhsw-gsfw/api/waterWorks/waterInfo', {
    body: getWaterInfoQueryParams(period),
  });

  return {
    totalWaterSupply: parseApiNumber(res?.data?.totalWaterSupply),
    totalWaterSupplyDeal: parseApiNumber(res?.data?.totalWaterSupplyDeal),
  };
}

export async function fetchWaterSupplyTrendSeries(period = 'day') {
  const res = await http.get('/cloud/device/realtime/monitor/data/eCharts', {
    body: getTrendSeriesQueryParams(period),
  });

  const seriesList = res?.data || [];

  return {
    data: aggregateTrendSeries(seriesList, period),
    unit: resolveTrendUnit(seriesList),
  };
}

export async function fetchPartitionHealthReasonsKanbanData(params = {}) {
  const modelMonthRes = await http.postJson(
    '/cloud/zhsw-line/healthScoreModelRecord/modelMonth',
    {
      body: buildPartitionHealthReasonsModelMonthQuery(),
    },
  );
  const modelMonthList = getResponseDataList(modelMonthRes);
  const resolvedMonth = resolvePartitionHealthReasonsMonth(params?.month, modelMonthList);
  const healthModelId = modelMonthList?.[0]?.modelId;

  if (!healthModelId) {
    return {
      month: resolvedMonth,
      healthModelId: undefined,
      healthLevelList: [],
      materialHealthList: [],
      lineAgeList: [],
    };
  }

  const [healthLevelRes, materialHealthRes, lineAgeRes] = await Promise.all([
    http.postJson('/cloud/zhsw-line/healthScoreMonthRecord/healthLevelRanking', {
      body: buildPartitionHealthReasonsHealthLevelRankingQuery({
        month: resolvedMonth,
        modelId: healthModelId,
      }),
    }),
    params?.partitionId
      ? http.postJson('/cloud/zhsw-line/healthScoreMonthRecord/materialHealthLength', {
          body: buildPartitionHealthReasonsPartitionQuery({
            partitionId: params.partitionId,
            month: resolvedMonth,
            modelId: healthModelId,
          }),
        })
      : Promise.resolve({ data: [] }),
    params?.partitionId
      ? http.postJson('/cloud/zhsw-line/healthScoreMonthRecord/lineAgeLength', {
          body: buildPartitionHealthReasonsPartitionQuery({
            partitionId: params.partitionId,
            month: resolvedMonth,
            modelId: healthModelId,
          }),
        })
      : Promise.resolve({ data: [] }),
  ]);

  return {
    month: resolvedMonth,
    healthModelId,
    healthLevelList: getResponseDataList(healthLevelRes),
    materialHealthList: getResponseDataList(materialHealthRes),
    lineAgeList: getResponseDataList(lineAgeRes),
  };
}

export async function fetchWaterFeeRecoveryBoard(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/waterFeeRecovery/board', {
    body: params,
  });

  return res?.data || null;
}

export async function fetchWaterFeeRecoveryTrend(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/waterFeeRecovery/trend', {
    body: params,
  });

  return res?.data || null;
}

export async function fetchWaterFeeRecoveryPaymentChannel(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/waterFeeRecovery/paymentChannel', {
    body: params,
  });

  return res?.data || null;
}

export async function fetchWaterSalesTrend(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/waterFeeRecovery/waterSalesTrend', {
    body: params,
  });

  return res?.data || null;
}

export async function fetchUserPerformanceBehaviorTrend(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/userUseWaterStatisticsMonth/list', {
    body: params,
  });

  return Array.isArray(res?.data) ? res.data : [];
}

export async function fetchUserPerformanceBehaviorDetail(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/userUseWaterStatisticsMonth/getDetail', {
    body: params,
  });

  return res?.data || null;
}

export async function fetchUserPerformanceBehaviorPaymentRecords(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/paymentRecord/list', {
    body: params,
  });

  return Array.isArray(res?.data) ? res.data : [];
}

export async function fetchUserPerformanceBehaviorWaterUsageRecords(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/waterUsageRecord/list', {
    body: params,
  });

  return Array.isArray(res?.data) ? res.data : [];
}

export async function fetchUserWaterFeature(params = {}) {
  const res = await http.postJson(
    '/cloud/zhsw-ysdh/api/waterUsageRecord/waterUsage/userWaterFeature',
    {
      body: params,
    },
  );

  return res?.data || null;
}

const STATISTICAL_FORM_BIND_DEVICE_LIST_URL =
  '/cloud/ecgs/api/statistical/form/bind/device/list';

function resolveFormIdFromBindDeviceRows(rows, userCode) {
  const list = Array.isArray(rows) ? rows : [];
  const matchedRow =
    list.find((item) => String(item?.accountNumber) === String(userCode)) ?? list[0];

  return matchedRow?.formId || null;
}

export async function fetchPartitionIdByUserCode(userCode) {
  if (!userCode) {
    return null;
  }

  const accountNumber = String(userCode);
  const bindDeviceRes = await http.postJson(STATISTICAL_FORM_BIND_DEVICE_LIST_URL, {
    body: {
      accountNumber,
    },
  });

  const formId = resolveFormIdFromBindDeviceRows(bindDeviceRes?.data, accountNumber);
  if (!formId) {
    return null;
  }

  const partitionListRes = await http.get(`${PARTITION_SETTING_BASE}/list`, {
    body: {},
  });
  const partitionList = Array.isArray(partitionListRes?.data) ? partitionListRes.data : [];

  for (const partition of partitionList) {
    const partitionId = partition?.id;
    if (!partitionId) {
      continue;
    }

    const partitionDetailRes = await http.get(`${PARTITION_SETTING_BASE}/get`, {
      body: { id: partitionId },
    });
    const waterAllocationList = Array.isArray(partitionDetailRes?.data?.waterAllocationList)
      ? partitionDetailRes.data.waterAllocationList
      : [];

    const matchedAllocation = waterAllocationList.find(
      (item) => String(item?.statisticalFormId) === String(formId),
    );
    if (matchedAllocation) {
      return partitionId;
    }
  }

  return null;
}

export async function fetchAlarmRecordPage(params = {}) {
  const { query, body } = buildAlarmRecordQueryParams(params);
  const queryString = `page=${encodeURIComponent(query.page)}&size=${encodeURIComponent(query.size)}`;

  const res = await http.postJson(`/cloud/device/alarmInfo/page?${queryString}`, {
    body,
  });

  const rows = Array.isArray(res?.data?.rows) ? res.data.rows : [];
  const total = Number(res?.data?.total);

  return {
    rows,
    total: Number.isFinite(total) ? total : rows.length,
  };
}

export async function releaseAlarmRecord(params = {}) {
  const res = await http.get('/cloud/device/alarmInfo/release', {
    body: params,
  });

  if (res?.result === 0 || res?.result === '0') {
    return res?.data;
  }

  return undefined;
}

export async function dispatchAlarmRecord(params = {}) {
  const res = await http.get('/cloud/device/alarmInfo/dispatch', {
    body: params,
  });

  if (res?.result === 0 || res?.result === '0') {
    return res?.data;
  }

  return undefined;
}

export async function prepareDispatchOrder(row = {}) {
  const id = row?.id ?? row?.alarmId;
  if (!id) {
    return null;
  }

  const caseReportId = generateCaseReportId();
  const dispatchData = await dispatchAlarmRecord({ id, caseReportId });
  const resolvedCaseReportId =
    dispatchData?.caseReportId ?? caseReportId;

  return {
    ...buildDispatchOrderQuery(row),
    ...(dispatchData && typeof dispatchData === 'object' ? dispatchData : {}),
    caseReportId: resolvedCaseReportId,
  };
}

export async function fetchSupplyWaterDaily30Average() {
  const rows = await queryIndicatorFormBySummary('indicator_form_gs', [
    'indicator_basic_jsstrjgs',
  ]);

  if (!rows) {
    return PLACEHOLDER;
  }

  return sumIndicatorField(rows, 'indicator_basic_jsstrjgs');
}

/** 用水：用水户、居民小区，同一指标汇总接口一次取回 */
export async function fetchUseWaterMetrics() {
  const rows = await queryIndicatorFormBySummary('indicator_form_ys', [
    'indicator_basic_ysh',
    'indicator_basic_jmxq',
  ]);

  if (!rows) {
    return {
      waterUser: PLACEHOLDER,
      residentialCommunity: PLACEHOLDER,
    };
  }

  return {
    waterUser: sumIndicatorField(rows, 'indicator_basic_ysh'),
    residentialCommunity: sumIndicatorField(rows, 'indicator_basic_jmxq'),
  };
}

export async function fetchWaterUserTotal() {
  const { waterUser } = await fetchUseWaterMetrics();
  return waterUser;
}

export async function fetchResidentialCommunityCount() {
  const { residentialCommunity } = await fetchUseWaterMetrics();
  return residentialCommunity;
}

export async function fetchWaterSupplyBusinessLayoutMetrics() {
  const rows = await queryIndicatorFormBySummary('indicator_form_gsytbj', [
    'indicator_basic_fwmj',
    'indicator_basic_fwrk',
  ]);

  if (!rows) {
    return {
      serviceArea: PLACEHOLDER,
      servicePopulation: PLACEHOLDER,
    };
  }

  return {
    serviceArea: sumIndicatorField(rows, 'indicator_basic_fwmj'),
    servicePopulation: sumIndicatorField(rows, 'indicator_basic_fwrk'),
  };
}

const WATER_USAGE_ANALYSIS_STATISTICS_URL = '/cloud/ecgs/api/waterUsageAnalysis/statistics';

function fetchWaterUsageAnalysisStatistics(body) {
  return http.postJson(WATER_USAGE_ANALYSIS_STATISTICS_URL, {
    body,
  }).catch(() => undefined);
}

export async function fetchWaterTotalInfoItems(params = {}) {
  const { analysisMonth = formatAnalysisMonth() } = params;
  const queryBodies = buildWaterTotalInfoQueryBodies(analysisMonth);

  const [increase, decrease, zeroUse] = await Promise.all([
    fetchWaterUsageAnalysisStatistics(queryBodies.increase),
    fetchWaterUsageAnalysisStatistics(queryBodies.decrease),
    fetchWaterUsageAnalysisStatistics(queryBodies.zeroUse),
  ]);

  return buildWaterTotalInfoItemsFromStatistics({
    increase,
    decrease,
    zeroUse,
  });
}

export async function fetchUserProfileBasicInforData(params = {}) {
  const resolvedUserIds = Array.isArray(params.userIds) && params.userIds.length > 0
    ? params.userIds.map((id) => String(id))
    : params.waterUserCode != null && params.waterUserCode !== ''
      ? [String(params.waterUserCode)]
      : USER_PROFILE_BASIC_INFOR_USER_IDS;
  const userIds = resolvedUserIds.join(',');
  const userRes = await http.get('/cloud/zhsw-ysdh/api/waterUser/getByUserIds', {
    body: {
      userIds,
    },
  });

  const userSource = resolveUserProfileBasicInforSource({
    user: userRes?.data,
  });
  const user = userSource.user;

  if (!user?.id) {
    return {
      user,
      meter: null,
      waterUsageRecord: [],
    };
  }

  const [meterRes, waterUsageRecordRes] = await Promise.all([
    http.get('/cloud/zhsw-ysdh/api/meter/getByWaterUserId', {
      body: {
        waterUserId: user.id,
      },
    }),
    http.postJson('/cloud/zhsw-ysdh/api/waterUsageRecord/list', {
      body: {
        userIds: resolvedUserIds,
      },
    }),
  ]);

  return {
    user,
    meter: meterRes?.data,
    waterUsageRecord: waterUsageRecordRes?.data,
  };
}

export async function fetchComplaintBehaviorIndex(params = {}) {
  const res = await http.get('/cloud/zhsw-lufeng/api/workOrder/complaintBehaviorIndex', {
    body: params,
  });

  return res?.data || null;
}

export async function fetchMarketingUserStatistics(params = {}) {
  const res = await http.postJson('/cloud/zhsw-ysdh/api/marketingUserStatistics/waterUserProfileStatistics', {
    body: params,
  });

  return res?.data || null;
}

export async function fetchUserbaseUserTypeData() {
  try {
    const res = await http.get('/cloud/zhsw-ysdh/api/marketingUserStatistics/userType');

    return buildUserbaseData(res?.data);
  } catch {
    return buildUserbaseData(null);
  }
}

const THEME_LIBRARY_INDICATOR_KEYS = [
  'indicator_basic_scscsj',
  'indicator_basic_spszsj',
  'indicator_basic_gwgzsj',
  'indicator_basic_dxkjgw',
  'indicator_basic_ysssyh',
  'indicator_basic_znfx',
];

export async function fetchThemeLibraryMetrics() {
  const rows = await queryIndicatorFormBySummary(
    'indicator_form_zhswztk',
    THEME_LIBRARY_INDICATOR_KEYS,
  );

  if (!rows) {
    return THEME_LIBRARY_INDICATOR_KEYS.reduce((acc, key) => {
      acc[key] = PLACEHOLDER;
      return acc;
    }, {});
  }

  return THEME_LIBRARY_INDICATOR_KEYS.reduce((acc, key) => {
    acc[key] = sumIndicatorField(rows, key);
    return acc;
  }, {});
}

export async function fetchWorkOrderAnalysisData(params = {}) {
  const {
    analysisPicker = WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
    analysisDate,
    analysisMonth = WORK_ORDER_ANALYSIS_DEFAULT_MONTH,
    tenantId = getVtxToken('tenantId'),
    ...otherParams
  } = params;
  const resolvedAnalysisDate = analysisDate || analysisMonth || formatWorkOrderAnalysisDate(new Date(), analysisPicker);
  const queryParams = {
    ...buildWorkOrderAnalysisQuery({
      picker: analysisPicker,
      date: resolvedAnalysisDate,
    }),
    ...otherParams,
  };
  const headers = tenantId ? { tenantId } : {};

  const [sourceRes, progressRes] = await Promise.all([
    http.get(WORK_ORDER_SOURCE_ANALYSIS_URL, {
      body: queryParams,
      headers,
    }),
    http.get(WORK_ORDER_HIGH_FREQUENCY_ANALYSIS_URL, {
      body: queryParams,
      headers,
    }),
  ]);
  const sourceViewModel = buildWorkOrderAnalysisSourceViewModel(sourceRes?.data);
  const progressViewModel = buildWorkOrderAnalysisProgressViewModel(progressRes?.data);

  return {
    displayTotal: sourceViewModel.displayTotal,
    sourceItems: sourceViewModel.sourceItems,
    progressItems: progressViewModel.progressItems,
  };
}

export async function fetchWorkOrderTrackingPage(params = {}) {
  const {
    page = 0,
    size = DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
    tenantId = getVtxToken('tenantId'),
    ...queryParams
  } = params;
  const headers = tenantId ? { tenantId } : {};
  const res = await http.get(WORK_ORDER_PAGE_URL, {
    body: {
      page,
      size,
      ...queryParams,
    },
    headers,
  });

  return normalizeWorkOrderTrackingPage(res?.data, { page, size });
}

export async function fetchWorkOrderAcceptanceDetail(params = {}) {
  const {
    id,
    tenantId = getVtxToken('tenantId'),
    userId = getVtxToken('userId'),
    ...queryParams
  } = params;
  if (id === undefined || id === null || id === '') {
    return normalizeWorkOrderAcceptanceDetail(null);
  }

  const headers = {
    ...(tenantId ? { tenantId } : null),
    ...(userId ? { userId } : null),
  };
  const res = await http.get(WORK_ORDER_DETAIL_URL, {
    body: {
      id,
      ...queryParams,
    },
    headers,
  });

  return normalizeWorkOrderAcceptanceDetail(res?.data);
}

export async function fetchCustomerOrderOverviewData(params = {}) {
  const {
    tenantId = getVtxToken('tenantId'),
    userId = getVtxToken('userId'),
    ...queryParams
  } = params;
  const currentMonth = dayjs();
  const defaultRange = {
    startTime: currentMonth.subtract(11, 'month').startOf('month').format('YYYY-MM-DD HH:mm:ss'),
    endTime: currentMonth.endOf('month').format('YYYY-MM-DD HH:mm:ss'),
  };
  const headers = {
    ...(tenantId ? { tenantId } : null),
    ...(userId ? { userId } : null),
  };
  const res = await http.get(CUSTOMER_ORDER_OVERVIEW_URL, {
    body: {
      ...defaultRange,
      ...queryParams,
    },
    headers,
  });

  const data = res?.data || {};
  return normalizeCustomerOrderOverviewData({
    rows: Array.isArray(data.rows) ? data.rows : [],
    trend: Array.isArray(data.trend) ? data.trend : [],
  });
}

export async function fetchBusinessPerformanceBenefitStatistics(params = {}) {
  const {
    tenantId = getVtxToken('tenantId'),
    userId = getVtxToken('userId'),
    ...queryParams
  } = params;
  const headers = {
    ...(tenantId ? { tenantId } : null),
    ...(userId ? { userId } : null),
  };
  const res = await http.get(BUSINESS_PERFORMANCE_BENEFIT_STATISTICS_URL, {
    body: queryParams,
    headers,
  });

  return buildBusinessPerformanceModelFromBenefitStatistics(res?.data);
}

export async function fetchPressurePointOverviewList(params = {}) {
  const { monitorItemCode = 'w_pressure_out' } = params;
  const tenantId = getVtxToken('tenantId');
  const res = await http.get(DEVICE_VALUES_API, {
    body: {
      tenantId,
      monitorItemCode,
    },
  });

  const normalized = normalizeDeviceValuesList(res, undefined, monitorItemCode);
  return Array.isArray(normalized?.data) ? normalized.data : [];
}

export async function fetchFirstWaterSupplyPlantFacility() {
  const res = await http.get('/cloud/jcss-reborn/facility/list', {
    body: {
      code: 'water_supply_plant',
    },
  });

  return resolveFirstFacility(res?.data);
}

export async function fetchWaterSupplyPlantFacilities() {
  const res = await http.get('/cloud/jcss-reborn/facility/list', {
    body: {
      code: 'water_supply_plant',
    },
  });

  const data = res?.data;

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.rows)) {
    return data.rows;
  }

  if (Array.isArray(data?.list)) {
    return data.list;
  }

  if (Array.isArray(data?.records)) {
    return data.records;
  }

  return [];
}

export async function fetchFacilityById(id) {
  if (id === undefined || id === null || id === '') {
    return null;
  }

  const res = await http.get('/cloud/jcss-reborn/facility/get', {
    body: {
      id,
      desensitization: false,
      coordType: 'wgs84',
    },
  });

  if (String(res?.result) === '0' || (!res?.result && res?.data)) {
    return res?.data || null;
  }

  return null;
}

export async function fetchProductionOverviewData() {
  const facility = await fetchFirstWaterSupplyPlantFacility();

  if (!facility?.id) {
    return buildProductionOverviewData({
      facility: null,
      waterInfo: null,
      factorRows: [],
    });
  }

  const [waterInfoRes, realtimeFactorRes] = await Promise.all([
    http.get('/cloud/zhsw-gsfw/api/waterWorks/waterInfo', {
      body: getProductionWaterInfoQueryParams(facility.id),
    }),
    http.get('/cloud/device/realtime/monitor/data/realtimeFactorValueList', {
      body: {
        collectFrequency: 'realtime',
        objectId: facility.id,
      },
    }),
  ]);

  const realtimeFactorRows = Array.isArray(realtimeFactorRes?.data)
    ? realtimeFactorRes.data
    : Array.isArray(realtimeFactorRes?.data?.rows)
      ? realtimeFactorRes.data.rows
      : [];

  return buildProductionOverviewData({
    facility,
    waterInfo: waterInfoRes?.data,
    factorRows: realtimeFactorRows,
  });
}

export async function fetchDataOverviewPanelItems() {
  const facility = await fetchFirstWaterSupplyPlantFacility();

  if (!facility?.id) {
    return buildDataOverviewItems([]);
  }

  const realtimeFactorRes = await http.get('/cloud/device/realtime/monitor/data/realtimeFactorValueList', {
    body: {
      collectFrequency: 'realtime',
      objectId: facility.id,
    },
  });

  const realtimeFactorRows = Array.isArray(realtimeFactorRes?.data)
    ? realtimeFactorRes.data
    : Array.isArray(realtimeFactorRes?.data?.rows)
      ? realtimeFactorRes.data.rows
      : [];

  return buildDataOverviewItems(realtimeFactorRows);
}

export async function fetchOutletPressureTrendPointOptions(params = {}) {
  const { facilityId } = params;
  const res = await http.get('/cloud/device/realtime/monitor/data/realtimeFactorValueList', {
    body: {
      collectFrequency: 'realtime',
      objectId: resolveOutletPressureFacilityId(facilityId),
    },
  });

  return normalizeRows(res?.data).filter((item) => item?.monitorTypeCode === 'w_pressure');
}

export async function fetchOutletPressureTrendChartData(params = {}) {
  const chartQuery = getOutletPressureTrendQueryParams(params);
  const rangeConfigQuery = getOutletPressureTrendRangeConfigQueryParams(params);

  const [chartRes, rangeConfigRes] = await Promise.all([
    http.get('/cloud/device/realtime/monitor/data/eCharts', {
      body: chartQuery,
    }),
    http.postJson(`/cloud/zhsw-jcyj/api/factorValuePassRate/rangeConfig/page?page=${rangeConfigQuery.query.page}&size=${rangeConfigQuery.query.size}`, {
      body: rangeConfigQuery.body,
    }),
  ]);

  return {
    ...normalizeOutletPressureTrendSeries(chartRes?.data, params),
    ...resolveOutletPressureRangeConfig(normalizeRows(rangeConfigRes?.data)),
  };
}

export async function fetchWaterVolumeTrendChartData(params = {}) {
  const res = await http.get('/cloud/device/realtime/monitor/data/eCharts', {
    body: getWaterVolumeTrendQueryParams(params),
  });

  return normalizeWaterVolumeTrendSeries(res?.data);
}

export async function fetchPressurePointOverviewData() {
  const res = await http.postJson('/cloud/zhsw-jcyj/api/waterPressure/statistic', {
    body: {},
  });

  return buildPressurePointOverviewData(res?.data);
}

export async function fetchOverviewWaterVolumeMetrics() {
  const res = await http.postJson('/cloud/zhsw-jcyj/api/waterVolume/getRealTimeWaterVolume', {
    body: {},
  });

  return buildOverviewWaterVolumeMetrics(res?.data);
}

export async function fetchFacilityMapDot(params = {}) {
  const res = await http.postJson('/cloud/zhsw-jcyj/api/waterVolume/facilityMapDot', {
    body: {
      monitorItemCodes: [],
      waterPlantFacilityIds: [],
      facilitySubTypes: [
        'water_supply_plant',
        'line',
        'water_supply_line',
        'raw_water_line',
        'point',
        'water_supply_point',
        'raw_water_point',
        'gs_pump_station',
        'raw_water_pump_station',
      ],
      ...params,
    },
  });

  return Array.isArray(res?.data) ? res.data : [];
}

export async function fetchOverviewWaterVolumeRealtimeTrendData(now = dayjs()) {
  const current = dayjs(now);
  const yesterday = current.subtract(1, 'day');

  const [yesterdayRes, todayRes] = await Promise.all([
    http.post('/cloud/device/sdk/factor/history/factorValues', {
      body: {
        monitorItemCode: 'w_wv_out_total',
        collectFrequency: 'hour',
        startTime: yesterday.startOf('day').format('YYYY-MM-DD HH:mm:ss'),
        endTime: yesterday.endOf('day').format('YYYY-MM-DD HH:mm:ss'),
        facilitySubTypes: 'water_supply_plant',
      },
    }),
    http.post('/cloud/device/sdk/factor/history/factorValues', {
      body: {
        monitorItemCode: 'w_wv_out_total',
        collectFrequency: 'hour',
        startTime: current.startOf('day').format('YYYY-MM-DD HH:mm:ss'),
        endTime: current.format('YYYY-MM-DD HH:mm:ss'),
        facilitySubTypes: 'water_supply_plant',
      },
    }),
  ]);

  return buildOverviewWaterVolumeRealtimeTrendData({
    yesterdayData: yesterdayRes?.data,
    todayData: todayRes?.data,
  });
}

export async function fetchOverviewWaterVolumeTrendData(params = {}) {
  const { picker = 'year', date = dayjs() } = params;
  const res = await http.postJson('/cloud/zhsw-jcyj/api/waterVolume/getWaterVolumeTrend', {
    body: getOverviewWaterVolumeTrendQueryParams({
      picker,
      date,
    }),
  });

  return buildOverviewWaterVolumeBoardTrendData(res?.data, picker);
}

export async function fetchOverviewWaterVolumePredictionData(now = dayjs()) {
  const res = await http.postJson('/cloud/zhsw-jcyj/api/waterVolume/getWaterVolumePrediction', {
    body: getOverviewWaterVolumePredictionQueryParams(now),
  });

  return buildOverviewWaterVolumePredictionData(res?.data);
}

export async function fetchUserWaterUsageTrendsData(range) {
  const res = await http.postJson(
    '/cloud/zhsw-ysdh//api/waterUserRelief/statisticsByMonthAndUserType',
    {
      body: buildUserWaterUsageTrendsRequestBody(range),
    },
  );

  return Array.isArray(res?.data) ? res.data : [];
}

export async function fetchUserWaterReliefReportPage(params = {}) {
  const { query, body } = buildUserWaterReliefReportPageRequest(params);
  const res = await http.get(
    `/cloud/zhsw-ysdh//api/waterUserRelief/page?page=${query.page}&size=${query.size}`,
    {
      body,
    },
  );

  const rows = normalizeUserWaterReliefReportRows(res?.data?.rows);
  const total = Number(res?.data?.total);

  return {
    rows,
    total: Number.isFinite(total) ? total : rows.length,
  };
}

export async function fetchUserBehaviorProfilePanelStats(
  userCode = USER_BEHAVIOR_PROFILE_PANEL_USER_CODE,
) {
  const res = await http.get('/cloud/zhsw-lufeng/api/workOrder/userWorkOrderStats', {
    body: {
      userCode,
    },
  });

  return res?.data || null;
}

function resolvePressureAnomalyDateRange(params = {}) {
  const { period = 'today', range } = params;

  if (period === 'custom' && range?.startDate && range?.endDate) {
    return {
      startDate: range.startDate,
      endDate: range.endDate,
    };
  }

  if (period === 'week') {
    return {
      startDate: dayjs().subtract(6, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      endDate: dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    };
  }

  return {
    startDate: dayjs().startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endDate: dayjs().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

function normalizeRows(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.rows)) {
    return data.rows;
  }

  return [];
}

export async function fetchPressureAnomalyRankData(params = {}) {
  const dateRange = resolvePressureAnomalyDateRange(params);
  const res = await http.postJson('/cloud/zhsw-jcyj/api/waterPressure/pressureAlarm', {
    body: {
      waterPlantFacilityIds: [],
      focusDeviceIds: [],
      ...dateRange,
    },
  });

  return normalizeRows(res?.data);
}

export async function fetchPressureAnomalyList(params = {}) {
  const { facilityName = '' } = params;
  const dateRange = resolvePressureAnomalyDateRange(params);
  const res = await http.postJson('/cloud/zhsw-jcyj/api/waterPressure/pressureAlarmList', {
    body: {
      ...dateRange,
      waterPlantFacilityIds: [],
      facilityName,
    },
  });

  return normalizeRows(res?.data);
}

const PARTITION_SETTING_BASE = '/cloud/ecgs/api/dma/partition/setting';

export async function fetchPartitionSetting(params = {}) {
  const id = params?.id ?? params?.partitionId;

  if (!id) {
    return null;
  }

  const res = await http.get(`${PARTITION_SETTING_BASE}/get`, {
    body: { id },
  });

  return res?.data || null;
}

export async function fetchPartitionSettingList(params = {}) {
  const res = await http.get(`${PARTITION_SETTING_BASE}/list`, {
    body: params,
  });

  return normalizePartitionOverviewLevelSelectOptions(res?.data);
}

const PARTITION_OVERVIEW_BASE = '/cloud/ecgs/api/partition/overview';

export async function fetchPartitionOverviewLevelSelect(params = {}) {
  const res = await http.get(`${PARTITION_OVERVIEW_BASE}/levelSelect`, {
    body: params,
  });

  return normalizePartitionOverviewLevelSelectOptions(res?.data);
}

const PIP_BURST_ALARM_BASE = '/cloud/zhsw-znfx/api/pipiBurstAlarm';
const GIS_ANALYZE_BASE = '/cloud/zhsw-znfx/api/gisAnalyze';
const NIGHT_MIN_FLOW_ANALYSIS_BASE = '/cloud/ecgs/api/night/min/flow/analysis';

export async function fetchNightMinFlowSummary(params = {}) {
  const res = await http.post(`${NIGHT_MIN_FLOW_ANALYSIS_BASE}/summary`, {
    body: params,
  });

  return res?.data || null;
}

export async function fetchNightMinFlowTrend(params = {}) {
  const res = await http.post(`${NIGHT_MIN_FLOW_ANALYSIS_BASE}/trend`, {
    body: params,
  });

  return normalizeRows(res?.data);
}

export async function fetchPipiBurstAlarmList(params = {}) {
  const res = await http.get(PIP_BURST_ALARM_BASE + '/list', {
    body: params,
  });

  return normalizeRows(res?.data);
}

export async function fetchPipiBurstAlarmListByBody(params = {}) {
  const res = await http.postJson(PIP_BURST_ALARM_BASE + '/listByBody', {
    body: params,
  });

  return normalizeRows(res?.data);
}

export async function fetchPipiBurstAlarmPointListMap(params = {}) {
  const res = await http.postJson(PIP_BURST_ALARM_BASE + '/realDataAllList', {
    body: {
      facilityTypeCode: 'water_supply_point',
      deviceTypeIds: ['MANOMETER', 'FLOW_STATION'],
      manageUnitIds: [''],
      coordinateType: 'wgs84',
      ...params,
    },
  });

  return normalizeRows(res?.data);
}

export async function fetchPipiBurstAlarmById(id) {
  if (!id) {
    return null;
  }

  const res = await http.get(`${PIP_BURST_ALARM_BASE}/getById?id=${id}`, {
    body: {},
  });

  return res?.data || null;
}

export async function fetchMonitorECharts(params = {}) {
  const res = await http.get('/cloud/device/realtime/monitor/data/eCharts', {
    body: params,
  });

  return Array.isArray(res?.data) ? res.data : [];
}

export async function fetchRealtimeMonitoringFactorValues(params = {}) {
  const {
    facilityId = REALTIME_MONITORING_FACILITY_ID,
    collectFrequency = 'realtime',
    ...queryParams
  } = params;
  const res = await http.get('/cloud/device/realtime/monitor/data/realtimeFactorValueList', {
    body: {
      collectFrequency,
      facilityId,
      ...queryParams,
    },
  });

  if (Array.isArray(res?.data)) {
    return res.data;
  }

  if (Array.isArray(res?.data?.rows)) {
    return res.data.rows;
  }

  return [];
}

export async function fetchRealtimeMonitoringData(params = {}) {
  const {
    facilityId = REALTIME_MONITORING_FACILITY_ID,
    range,
  } = params;
  const defaultRange = getRealtimeMonitoringChartRange();
  const resolvedRange = range && typeof range === 'object'
    ? { ...defaultRange, ...range }
    : defaultRange;
  const chartBaseParams = {
    collectFrequency: 'hour',
    facilityId,
    startTime: resolvedRange.startTime,
    endTime: resolvedRange.endTime,
  };

  const [realtimeFactors, dosingSeries, turbiditySeries] = await Promise.all([
    fetchRealtimeMonitoringFactorValues({ facilityId }),
    fetchMonitorECharts({
      ...chartBaseParams,
      monitorItemCode: REALTIME_MONITORING_CODES.dosingAmount,
    }),
    fetchMonitorECharts({
      ...chartBaseParams,
      monitorItemCode: REALTIME_MONITORING_CODES.outTurbidity,
    }),
  ]);

  return normalizeRealtimeMonitoringData({
    realtimeFactors,
    dosingSeries,
    turbiditySeries,
  });
}

export async function fetchExplosionRangeAnalysis(params = {}) {
  const { pointCodes = [], lineType = 2 } = params;
  const res = await http.postJson(GIS_ANALYZE_BASE + '/explosionRangeAnalysis', {
    body: {
      lineType,
      pointCodes: Array.isArray(pointCodes) ? pointCodes.filter(Boolean) : [],
    },
  });

  return normalizeRows(res?.data);
}

export async function fetchDetonationPointAnalysis(params = {}) {
  const { lineType = 2, pointCode, code, selectType = 1, expand = false } = params;
  const body = { lineType };

  if (selectType === 2 && code) {
    body.selectType = 2;
    body.code = code;
  } else {
    body.selectType = 1;
    body.pointCode = pointCode || code;
  }

  const res = await http.postJson(GIS_ANALYZE_BASE + '/detonationPointAnalysis', {
    body,
    extraHeader: expand ? { msg: '扩大关阀' } : undefined,
  });

  return normalizeRows(res?.data);
}
