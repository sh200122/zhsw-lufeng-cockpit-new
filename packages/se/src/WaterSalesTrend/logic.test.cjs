const assert = require('assert');
const path = require('path');
const { pathToFileURL } = require('url');

const sourcePath = path.join(__dirname, 'logic.js');

(async () => {
  const {
    buildWaterSalesTrendRequestParams,
    getDefaultWaterSalesTrendRange,
    normalizeWaterSalesTrendRange,
    normalizeWaterSalesTrendModel,
    hasWaterSalesTrendData,
    selectWaterSalesTrendSourceModel,
    selectActiveWaterSalesTrendRemoteModel,
    getWaterSalesTrendDisplayState,
    createWaterSalesTrendRequestKey,
    createSafeWaterSalesTrendRequestKey,
    WATER_SALES_TREND_CHART_UNIT_CONFIG,
    WATER_SALES_TREND_MAX_MONTHS,
    WATER_SALES_TREND_LEGEND,
    WATER_SALES_TREND_SERIES,
  } = await import(pathToFileURL(sourcePath).href);

    const params = buildWaterSalesTrendRequestParams(['2026-01-15', '2026-03-20'], { branchNumber: 'A' });
    assert.strictEqual(params.startTime, '2026-01-01 00:00:00');
    assert.strictEqual(params.endTime, '2026-03-31 23:59:59');
    assert.strictEqual(params.trendMonths, 3);
    assert.strictEqual(params.branchNumber, 'A');

    const monthStringParams = buildWaterSalesTrendRequestParams(['2026-01', '2026-03']);
    assert.strictEqual(monthStringParams.startTime, '2026-01-01 00:00:00');
    assert.strictEqual(monthStringParams.endTime, '2026-03-31 23:59:59');
    assert.strictEqual(monthStringParams.trendMonths, 3);
    assert.strictEqual(WATER_SALES_TREND_MAX_MONTHS, 12);

    const reversedParams = buildWaterSalesTrendRequestParams(['2026-03-20', '2026-01-15']);
    assert.strictEqual(reversedParams.startTime, '2026-01-01 00:00:00');
    assert.strictEqual(reversedParams.endTime, '2026-03-31 23:59:59');
    assert.strictEqual(reversedParams.trendMonths, 3);

    const fixedNow = (await import('dayjs')).default('2026-08-07');
    const fallbackParams = buildWaterSalesTrendRequestParams(undefined, {}, fixedNow);
    assert.strictEqual(fallbackParams.startTime, '2025-08-01 00:00:00');
    assert.strictEqual(fallbackParams.endTime, '2026-07-31 23:59:59');
    assert.strictEqual(fallbackParams.trendMonths, 12);
    const defaultRange = getDefaultWaterSalesTrendRange(fixedNow);
    const missingStartParams = buildWaterSalesTrendRequestParams([undefined, defaultRange[1]], {}, fixedNow);
    assert.strictEqual(
      missingStartParams.startTime,
      defaultRange[0].startOf('month').format('YYYY-MM-DD HH:mm:ss'),
    );
    assert.strictEqual(missingStartParams.trendMonths, 12);
    const malformedDateParams = buildWaterSalesTrendRequestParams(
      ['2026-02-31', defaultRange[1]],
      {},
      fixedNow,
    );
    assert.strictEqual(
      malformedDateParams.startTime,
      defaultRange[0].startOf('month').format('YYYY-MM-DD HH:mm:ss'),
    );
    const freeFormDateParams = buildWaterSalesTrendRequestParams(
      ['2026/03/15', defaultRange[1]],
      {},
      fixedNow,
    );
    assert.strictEqual(
      freeFormDateParams.startTime,
      defaultRange[0].startOf('month').format('YYYY-MM-DD HH:mm:ss'),
    );
    const isoDateParams = buildWaterSalesTrendRequestParams(
      ['2026-03-15', '2026-04-20'],
      {},
      fixedNow,
    );
    assert.strictEqual(isoDateParams.startTime, '2026-03-01 00:00:00');
    assert.strictEqual(isoDateParams.endTime, '2026-04-30 23:59:59');
    const offsetBoundaryParams = buildWaterSalesTrendRequestParams(
      ['2026-03-01', '2026-03-31'],
      {},
      fixedNow,
    );
    assert.strictEqual(offsetBoundaryParams.startTime, '2026-03-01 00:00:00');
    assert.strictEqual(offsetBoundaryParams.endTime, '2026-03-31 23:59:59');
    const invalidEndParams = buildWaterSalesTrendRequestParams(['2026-02-01', 'bad-date'], {}, fixedNow);
    assert.strictEqual(invalidEndParams.startTime, '2026-02-01 00:00:00');
    assert.strictEqual(
      invalidEndParams.endTime,
      defaultRange[1].endOf('month').format('YYYY-MM-DD HH:mm:ss'),
    );
    const cappedFutureParams = buildWaterSalesTrendRequestParams(['2026-08', '2026-10'], {}, fixedNow);
    assert.strictEqual(cappedFutureParams.startTime, '2026-07-01 00:00:00');
    assert.strictEqual(cappedFutureParams.endTime, '2026-07-31 23:59:59');
    assert.strictEqual(cappedFutureParams.trendMonths, 1);
    const cappedLongRangeParams = buildWaterSalesTrendRequestParams(['2025-01', '2026-07'], {}, fixedNow);
    assert.strictEqual(cappedLongRangeParams.startTime, '2025-08-01 00:00:00');
    assert.strictEqual(cappedLongRangeParams.endTime, '2026-07-31 23:59:59');
    assert.strictEqual(cappedLongRangeParams.trendMonths, 12);
    const normalizedPickerRange = normalizeWaterSalesTrendRange([], fixedNow);
    assert.strictEqual(normalizedPickerRange[0].format('YYYY-MM'), defaultRange[0].format('YYYY-MM'));
    assert.strictEqual(normalizedPickerRange[1].format('YYYY-MM'), defaultRange[1].format('YYYY-MM'));
    const reversedPickerRange = normalizeWaterSalesTrendRange(['2026-03', '2026-01'], fixedNow);
    assert.strictEqual(reversedPickerRange[0].format('YYYY-MM'), '2026-01');
    assert.strictEqual(reversedPickerRange[1].format('YYYY-MM'), '2026-03');
    const futurePickerRange = normalizeWaterSalesTrendRange(['2026-08', '2026-10'], fixedNow);
    assert.strictEqual(futurePickerRange[0].format('YYYY-MM'), '2026-07');
    assert.strictEqual(futurePickerRange[1].format('YYYY-MM'), '2026-07');
    const cappedPickerRange = normalizeWaterSalesTrendRange(['2025-01', '2026-07'], fixedNow);
    assert.strictEqual(cappedPickerRange[0].format('YYYY-MM'), '2025-08');
    assert.strictEqual(cappedPickerRange[1].format('YYYY-MM'), '2026-07');

    const model = normalizeWaterSalesTrendModel({
      title: 'ignored backend title',
      dateRangeText: '2026-01~2026-02',
      trend: [
        {
          month: '2026-01',
          lastYearWaterYield: '12.5',
          monthWaterYield: '15.2',
          recoveryRate: '100',
          meterReadingRate: '86.4',
        },
      ],
    });
    assert.strictEqual(model.title, '售水量趋势');
    assert.strictEqual(model.chartData[0].name, '1\u6708');
    assert.strictEqual(model.chartData[0].lastYearWaterYield, 0.00125);
    assert.strictEqual(model.chartData[0].monthWaterYield, 0.00152);
    assert.strictEqual(model.chartData[0].recoveryRate, 100);
    assert.strictEqual(model.chartData[0].meterReadingRate, 86.4);
    assert.strictEqual(hasWaterSalesTrendData(model), true);
    assert.strictEqual(hasWaterSalesTrendData({ chartData: [{ monthWaterYield: 0 }] }), true);

    const fallbackTitleModel = normalizeWaterSalesTrendModel({ trend: [] });
    assert.strictEqual(fallbackTitleModel.title, '售水量趋势');

    const sortedModel = normalizeWaterSalesTrendModel({
      trend: [
        { month: '2026-03', monthWaterYield: 3 },
        { month: '2026-01', monthWaterYield: 1 },
      ],
    });
    assert.strictEqual(sortedModel.chartData[0].name, '1\u6708');
    assert.strictEqual(sortedModel.chartData[1].name, '3\u6708');

    const duplicateMonthModel = normalizeWaterSalesTrendModel({
      trend: [
        {
          month: '2026-01',
          lastYearWaterYield: 1,
          monthWaterYield: 2,
          recoveryRate: 3,
          meterReadingRate: 4,
        },
        {
          month: '2026-01',
          lastYearWaterYield: 10,
          monthWaterYield: 20,
          recoveryRate: 30,
          meterReadingRate: 40,
        },
      ],
    });
    assert.strictEqual(duplicateMonthModel.chartData.length, 1);
    assert.strictEqual(duplicateMonthModel.chartData[0].lastYearWaterYield, 0.0011);
    assert.strictEqual(duplicateMonthModel.chartData[0].monthWaterYield, 0.0022);
    assert.strictEqual(duplicateMonthModel.chartData[0].recoveryRate, 16.5);
    assert.strictEqual(duplicateMonthModel.chartData[0].meterReadingRate, 22);

    const emptyModel = normalizeWaterSalesTrendModel({ trend: [] });
    assert.deepStrictEqual(emptyModel.chartData, []);
    assert.strictEqual(emptyModel.dateRangeText, '');
    assert.strictEqual(hasWaterSalesTrendData(emptyModel), false);

    const nullModel = normalizeWaterSalesTrendModel(null);
    assert.deepStrictEqual(nullModel.chartData, []);
    assert.strictEqual(nullModel.dateRangeText, '');

    const malformedRowModel = normalizeWaterSalesTrendModel({ trend: [null] });
    assert.deepStrictEqual(malformedRowModel.chartData, []);
    assert.strictEqual(hasWaterSalesTrendData(malformedRowModel), false);

    const invalidValueModel = normalizeWaterSalesTrendModel({
      trend: [
        {
          month: '2026-01',
          lastYearWaterYield: '--',
          monthWaterYield: '',
          recoveryRate: 'abc',
          meterReadingRate: null,
        },
      ],
    });
    assert.strictEqual(invalidValueModel.chartData[0].lastYearWaterYield, null);
    assert.strictEqual(invalidValueModel.chartData[0].monthWaterYield, null);
    assert.strictEqual(invalidValueModel.chartData[0].recoveryRate, null);
    assert.strictEqual(invalidValueModel.chartData[0].meterReadingRate, null);
    assert.strictEqual(hasWaterSalesTrendData(invalidValueModel), false);

    const strictValueModel = normalizeWaterSalesTrendModel({
      trend: [
        {
          month: '2026-13',
          monthWaterYield: 10,
        },
        {
          month: '2026-02',
          lastYearWaterYield: false,
          monthWaterYield: [],
          recoveryRate: true,
          meterReadingRate: {},
        },
      ],
    });
    assert.strictEqual(strictValueModel.chartData.length, 1);
    assert.strictEqual(strictValueModel.chartData[0].name, '2\u6708');
    assert.strictEqual(strictValueModel.chartData[0].lastYearWaterYield, null);
    assert.strictEqual(strictValueModel.chartData[0].monthWaterYield, null);
    assert.strictEqual(strictValueModel.chartData[0].recoveryRate, null);
    assert.strictEqual(strictValueModel.chartData[0].meterReadingRate, null);
    assert.strictEqual(hasWaterSalesTrendData(strictValueModel), false);

    const requestModel = { trend: [{ month: '2026-01', monthWaterYield: 1 }] };
    assert.strictEqual(
      selectWaterSalesTrendSourceModel({
        remoteModel: { requestKey: 'next', data: requestModel },
        requestKey: 'next',
      }),
      requestModel,
    );
    assert.strictEqual(
      selectWaterSalesTrendSourceModel({
        model: null,
        modelProvided: false,
        remoteModel: { requestKey: 'next', data: requestModel },
        requestKey: 'next',
      }),
      requestModel,
    );
    assert.strictEqual(
      selectWaterSalesTrendSourceModel({
        modelProvided: false,
        remoteModel: { requestKey: 'prev', data: requestModel },
        requestKey: 'next',
      }),
      null,
    );
    assert.strictEqual(
      selectWaterSalesTrendSourceModel({
        allowStale: true,
        modelProvided: false,
        remoteModel: { requestKey: 'prev', data: requestModel },
        requestKey: 'next',
      }),
      requestModel,
    );
    assert.strictEqual(
      selectWaterSalesTrendSourceModel({
        model,
        modelProvided: true,
        remoteModel: { data: requestModel },
      }),
      model,
    );
    assert.strictEqual(
      selectWaterSalesTrendSourceModel({
        model: null,
        modelProvided: true,
        remoteModel: { data: requestModel },
      }),
      null,
    );
    assert.strictEqual(
      selectActiveWaterSalesTrendRemoteModel({
        modelProvided: false,
        requestKey: 'next',
        remoteModel: { requestKey: 'prev', data: requestModel },
      }),
      null,
    );
    assert.deepStrictEqual(
      selectActiveWaterSalesTrendRemoteModel({
        modelProvided: false,
        requestKey: 'next',
        remoteModel: { requestKey: 'next', data: requestModel },
      }),
      { requestKey: 'next', data: requestModel },
    );
    assert.deepStrictEqual(
      getWaterSalesTrendDisplayState({
        activeRemoteModel: null,
        failedRequestKey: 'prev',
        loading: false,
        modelProvided: false,
        requestKey: 'next',
        viewModel: { chartData: [] },
      }),
      { failed: false, showLoading: false, isEmpty: true },
    );
    assert.deepStrictEqual(
      getWaterSalesTrendDisplayState({
        activeRemoteModel: null,
        failedRequestKey: 'next',
        loading: false,
        modelProvided: false,
        requestKey: 'next',
        viewModel: { chartData: [] },
      }),
      { failed: true, showLoading: false, isEmpty: true },
    );
    assert.deepStrictEqual(
      getWaterSalesTrendDisplayState({
        activeRemoteModel: null,
        failedRequestKey: undefined,
        loading: false,
        modelProvided: false,
        requestKey: undefined,
        viewModel: { chartData: [] },
      }),
      { failed: false, showLoading: false, isEmpty: true },
    );
    assert.deepStrictEqual(
      getWaterSalesTrendDisplayState({
        activeRemoteModel: null,
        failedRequestKey: null,
        loading: true,
        modelProvided: false,
        requestKey: 'next',
        viewModel: { chartData: [] },
      }),
      { failed: false, showLoading: true, isEmpty: false },
    );
    assert.deepStrictEqual(
      getWaterSalesTrendDisplayState({
        activeRemoteModel: null,
        failedRequestKey: 'next',
        loading: true,
        modelProvided: true,
        requestKey: 'next',
        viewModel: { chartData: [] },
      }),
      { failed: false, showLoading: false, isEmpty: true },
    );
    assert.deepStrictEqual(
      getWaterSalesTrendDisplayState({
        activeRemoteModel: null,
        failedRequestKey: 'next',
        loading: false,
        modelProvided: false,
        requestKey: 'next',
        viewModel: { chartData: [{ monthWaterYield: 1 }] },
      }),
      { failed: true, showLoading: false, isEmpty: false },
    );
    assert.deepStrictEqual(
      getWaterSalesTrendDisplayState({
        activeRemoteModel: { requestKey: 'next', data: requestModel },
        failedRequestKey: null,
        loading: false,
        modelProvided: false,
        requestKey: 'next',
        viewModel: { chartData: [{ monthWaterYield: 1 }] },
      }),
      { failed: false, showLoading: false, isEmpty: false },
    );

    const circularParams = { branchNumber: 'A' };
    circularParams.self = circularParams;
    assert.throws(
      () => createWaterSalesTrendRequestKey(circularParams),
      /does not support circular references/,
    );
    const sharedParams = { x: 1 };
    assert.strictEqual(
      createWaterSalesTrendRequestKey({ a: sharedParams, b: sharedParams }),
      '{"a":{"x":1},"b":{"x":1}}',
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ a: sharedParams, b: sharedParams }),
      createWaterSalesTrendRequestKey({ a: sharedParams, b: {} }),
    );
    assert.strictEqual(
      createWaterSalesTrendRequestKey({ b: 2, a: 1 }),
      createWaterSalesTrendRequestKey({ a: 1, b: 2 }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ badDate: new Date('bad-date') }),
      createWaterSalesTrendRequestKey({ badDate: null }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ extra: new Map([['branchNumber', 'A']]) }),
      createWaterSalesTrendRequestKey({ extra: new Map([['branchNumber', 'B']]) }),
    );
    assert.strictEqual(
      createWaterSalesTrendRequestKey({ extra: new Map([['b', 2], ['a', 1]]) }),
      createWaterSalesTrendRequestKey({ extra: new Map([['a', 1], ['b', 2]]) }),
    );
    assert.strictEqual(
      createWaterSalesTrendRequestKey({ extra: new Set(['b', 'a']) }),
      createWaterSalesTrendRequestKey({ extra: new Set(['a', 'b']) }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ extra: new URLSearchParams('branchNumber=A') }),
      createWaterSalesTrendRequestKey({ extra: new URLSearchParams('branchNumber=B') }),
    );
    assert.strictEqual(
      createWaterSalesTrendRequestKey({ extra: new URLSearchParams('b=2&a=1') }),
      createWaterSalesTrendRequestKey({ extra: new URLSearchParams('a=1&b=2') }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ total: BigInt('9007199254740993') }),
      createWaterSalesTrendRequestKey({ total: '9007199254740993' }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ total: Number.NaN }),
      createWaterSalesTrendRequestKey({ total: null }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ total: Number.POSITIVE_INFINITY }),
      createWaterSalesTrendRequestKey({ total: Number.NEGATIVE_INFINITY }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ total: -0 }),
      createWaterSalesTrendRequestKey({ total: 0 }),
    );
    const sparseArray = [];
    sparseArray[1] = 1;
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ value: sparseArray }),
      createWaterSalesTrendRequestKey({ value: [null, 1] }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ value: ['WaterSalesTrendValue', 'Array', [1, 2]] }),
      createWaterSalesTrendRequestKey({ value: [1, 2] }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ value: undefined }),
      createWaterSalesTrendRequestKey({ value: ['WaterSalesTrendValue', 'Undefined', null] }),
    );
    assert.throws(
      () => createWaterSalesTrendRequestKey({
        handler: function reloadTrend() {},
      }),
      /does not support function values/,
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({
        marker: Symbol.for('trend'),
        missing: undefined,
      }),
      createWaterSalesTrendRequestKey({
        marker: { __type: 'Symbol', value: { kind: 'global', key: 'trend' } },
        missing: { __type: 'Undefined' },
      }),
    );
    const localSymbol = Symbol('trend');
    assert.throws(
      () => createWaterSalesTrendRequestKey({ marker: localSymbol }),
      /does not support local Symbol values/,
    );
    assert.throws(
      () => createWaterSalesTrendRequestKey({ [Symbol('trend')]: 'A' }),
      /does not support local Symbol keys/,
    );
    const globalSymbolKey = Symbol.for('trend');
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ [`symbol:${JSON.stringify({ kind: 'global', key: 'trend' })}`]: 'plain' }),
      createWaterSalesTrendRequestKey({ [globalSymbolKey]: 'plain' }),
    );
    const protoParams = Object.create(null);
    protoParams.__proto__ = 'safe';
    assert.strictEqual(
      createWaterSalesTrendRequestKey(protoParams),
      '{"__proto__":"safe"}',
    );
    assert.strictEqual(
      createWaterSalesTrendRequestKey({
        range: {
          toJSON: () => '2026-01-01T00:00:00.000Z',
        },
      }),
      '{"range":"2026-01-01T00:00:00.000Z"}',
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({
        nested: {
          toJSON: () => ({ b: new Date('2026-01-02T00:00:00.000Z'), a: 1 }),
        },
      }),
      createWaterSalesTrendRequestKey({
        nested: {
          a: 1,
          b: { __type: 'Date', value: '2026-01-02T00:00:00.000Z' },
        },
      }),
    );
    class TrendParams {
      constructor(branchNumber) {
        this.branchNumber = branchNumber;
      }
    }
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ extra: new TrendParams('A') }),
      createWaterSalesTrendRequestKey({ extra: new TrendParams('B') }),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ extra: new TrendParams('A') }),
      createWaterSalesTrendRequestKey({ extra: { __type: 'TrendParams', value: { branchNumber: 'A' } } }),
    );
    class PrivateTrendParams {
      #branchNumber;

      constructor(branchNumber) {
        this.#branchNumber = branchNumber;
      }
    }
    const privateParams = new PrivateTrendParams('A');
    assert.throws(
      () => createWaterSalesTrendRequestKey({ extra: privateParams }),
      (error) => error instanceof TypeError && /does not support opaque/.test(error.message),
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ extra: new Error('A') }),
      createWaterSalesTrendRequestKey({ extra: new Error('B') }),
    );
    assert.throws(
      () => createWaterSalesTrendRequestKey({ extra: new WeakMap() }),
      /does not support opaque WeakMap objects/,
    );
    assert.notStrictEqual(
      createWaterSalesTrendRequestKey({ extra: /foo/ }),
      createWaterSalesTrendRequestKey({ extra: /bar/ }),
    );
    const selfJson = {};
    selfJson.toJSON = () => selfJson;
    assert.throws(
      () => createWaterSalesTrendRequestKey({ selfJson }),
      /does not support circular references/,
    );
    const safeSuccess = createSafeWaterSalesTrendRequestKey({ branchNumber: 'A' });
    assert.strictEqual(
      safeSuccess.requestKey,
      createWaterSalesTrendRequestKey({ branchNumber: 'A' }),
    );
    assert.strictEqual(safeSuccess.requestKeyError, null);

    const safeFailure = createSafeWaterSalesTrendRequestKey({ selfJson });
    assert.strictEqual(safeFailure.requestKeyError instanceof TypeError, true);
    assert.strictEqual(typeof safeFailure.requestKey, 'string');
    assert.notStrictEqual(safeFailure.requestKey.length, 0);
    assert.strictEqual(
      safeFailure.requestKey,
      createSafeWaterSalesTrendRequestKey({ selfJson }).requestKey,
    );
    assert.notStrictEqual(
      safeFailure.requestKey,
      createSafeWaterSalesTrendRequestKey({ extra: new WeakMap() }).requestKey,
    );
    const firstCircular = {};
    firstCircular.child = firstCircular;
    const secondCircular = { branchNumber: 'A' };
    secondCircular.child = secondCircular;
    assert.notStrictEqual(
      createSafeWaterSalesTrendRequestKey({ firstCircular }).requestKey,
      createSafeWaterSalesTrendRequestKey({ secondCircular }).requestKey,
    );
    const stableFn = function stableFn() {};
    const otherFn = function otherFn() {};
    assert.strictEqual(
      createSafeWaterSalesTrendRequestKey({ extra: stableFn }).requestKey,
      createSafeWaterSalesTrendRequestKey({ extra: stableFn }).requestKey,
    );
    assert.notStrictEqual(
      createSafeWaterSalesTrendRequestKey({ extra: stableFn }).requestKey,
      createSafeWaterSalesTrendRequestKey({ extra: otherFn }).requestKey,
    );
    const firstSymbol = Symbol('branch');
    const secondSymbol = Symbol('branch');
    assert.notStrictEqual(
      createSafeWaterSalesTrendRequestKey({ extra: firstSymbol }).requestKey,
      createSafeWaterSalesTrendRequestKey({ extra: secondSymbol }).requestKey,
    );
    const getterParams = {};
    Object.defineProperty(getterParams, 'extra', {
      enumerable: true,
      get() {
        throw new Error('getter failed');
      },
    });
    assert.strictEqual(
      createSafeWaterSalesTrendRequestKey(getterParams).requestKeyError instanceof Error,
      true,
    );
    const proxyParams = new Proxy({}, {
      ownKeys() {
        throw new Error('proxy ownKeys failed');
      },
    });
    assert.strictEqual(
      createSafeWaterSalesTrendRequestKey(proxyParams).requestKeyError instanceof Error,
      true,
    );
    assert.deepStrictEqual(
      WATER_SALES_TREND_LEGEND,
      WATER_SALES_TREND_SERIES.map((item) => item.name),
    );
    assert.deepStrictEqual(
      WATER_SALES_TREND_SERIES.map((item) => item.key),
      ['lastYearWaterYield', 'monthWaterYield', 'recoveryRate', 'meterReadingRate'],
    );
    assert.deepStrictEqual(
      WATER_SALES_TREND_SERIES.map((item) => ({ key: item.key, unit: item.unit })),
      [
        { key: 'lastYearWaterYield', unit: '万吨' },
        { key: 'monthWaterYield', unit: '万吨' },
        { key: 'recoveryRate', unit: '%' },
        { key: 'meterReadingRate', unit: '%' },
      ],
    );
    assert.deepStrictEqual(WATER_SALES_TREND_CHART_UNIT_CONFIG, {
      yAxisName: '(万吨)',
      yAxisNameRight: '(%)',
      unit: '万吨',
      rightUnit: '%',
    });

  console.log('WaterSalesTrend logic tests passed');
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
