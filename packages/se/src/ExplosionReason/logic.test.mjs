import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildExplosionReasonViewModel,
  EXPLOSION_REASON_CARD_WIDTH,
  EXPLOSION_REASON_CARD_GAP,
  EXPLOSION_REASON_SCROLLBAR_COLOR,
  EXPLOSION_REASON_SCROLLBAR_TOP_MARGIN,
  EXPLOSION_REASON_SCROLLBAR_TRACK_WIDTH,
  EXPLOSION_REASON_SUMMARY_BG_HEIGHT,
  EXPLOSION_REASON_SUMMARY_BG_OFFSET_LEFT,
  EXPLOSION_REASON_SUMMARY_BG_OFFSET_TOP,
  EXPLOSION_REASON_SUMMARY_BG_WIDTH,
  EXPLOSION_REASON_SUB_TITLE,
  EXPLOSION_REASON_SUMMARY_HEIGHT,
  EXPLOSION_REASON_SUMMARY_ICON_HEIGHT,
  EXPLOSION_REASON_SUMMARY_ICON_WIDTH,
  EXPLOSION_REASON_SUMMARY_UNIT_FONT_SIZE,
  EXPLOSION_REASON_SUMMARY_WIDTH,
  EXPLOSION_REASON_TITLE,
  getExplosionReasonScrollbarMetrics,
  normalizeExplosionReasonItems,
} from './logic.js';

test('normalizeExplosionReasonItems 收敛字段并识别等级', () => {
  const [first, second] = normalizeExplosionReasonItems([
    {
      id: 1,
      level: '二级',
      lineCode: 'L-001',
      code: 'A-001',
      startTime: '2026-01-02 15:30',
      address: '德清县富国路2号',
    },
    {
      id: 'x2',
      level: '3',
      pipelineName: 'L-002',
      alarmCode: 'A-002',
      alarmTime: '2026-01-03 10:00',
      location: '德清县富民路8号',
    },
  ]);

  assert.equal(first.level, 2);
  assert.equal(first.pipelineName, 'L-001');
  assert.equal(first.alarmCode, '1');
  assert.equal(first.alarmTime, '2026-01-02 15:30');
  assert.equal(first.location, '德清县富国路2号');

  assert.equal(second.level, 3);
  assert.equal(second.pipelineName, 'L-002');
});

test('normalizeExplosionReasonItems 没有位置时显示占位符', () => {
  const [first] = normalizeExplosionReasonItems([
    {
      id: 3,
      level: 1,
      lineCode: 'L-003',
      alarmCode: 'A-003',
      alarmTime: '2026-01-04 09:00',
    },
  ]);

  assert.equal(first.location, '-');
});

test('normalizeExplosionReasonItems 编号和时间优先级对齐 kanban', () => {
  const [first] = normalizeExplosionReasonItems([
    {
      id: '207300540462272999',
      alarmCode: 'A-003',
      startTime: '2026-07-03 18:22:33',
      alarmTime: '2026-07-01 10:00:00',
    },
  ]);

  assert.equal(first.alarmCode, '207300540462272999');
  assert.equal(first.alarmTime, '2026-07-03 18:22:33');
});

test('normalizeExplosionReasonItems 位置优先取 facilityAddress', () => {
  const [first] = normalizeExplosionReasonItems([
    {
      id: '1',
      facilityAddress: '德清县富国路2号',
      pressurePointName: '测压点',
      pressurePointCode: 'P01',
    },
  ]);

  assert.equal(first.location, '德清县富国路2号');
});

test('buildExplosionReasonViewModel 使用 Figma 对齐默认值并保留完整列表', () => {
  const viewModel = buildExplosionReasonViewModel({
    items: [
      { id: '1', pipelineName: '1' },
      { id: '2', pipelineName: '2' },
      { id: '3', pipelineName: '3' },
      { id: '4', pipelineName: '4' },
      { id: '5', pipelineName: '5' },
    ],
  });

  assert.equal(EXPLOSION_REASON_CARD_WIDTH, 428);
  assert.equal(viewModel.title, EXPLOSION_REASON_TITLE);
  assert.equal(viewModel.subTitle, EXPLOSION_REASON_SUB_TITLE);
  assert.equal(viewModel.items.length, 5);
  assert.equal(viewModel.total, 5);
  assert.equal(viewModel.summary.value, 5);
});

test('buildExplosionReasonViewModel 空列表时次数字段显示占位符', () => {
  const viewModel = buildExplosionReasonViewModel({
    items: [],
  });

  assert.equal(viewModel.items.length, 0);
  assert.equal(viewModel.summary.value, '-');
});

test('ExplosionReason Figma 布局关键尺寸保持稳定', () => {
  assert.equal(EXPLOSION_REASON_SUMMARY_WIDTH, 228);
  assert.equal(EXPLOSION_REASON_SUMMARY_HEIGHT, 48);
  assert.equal(EXPLOSION_REASON_SUMMARY_BG_WIDTH, 207);
  assert.equal(EXPLOSION_REASON_SUMMARY_BG_HEIGHT, 36);
  assert.equal(EXPLOSION_REASON_SUMMARY_BG_OFFSET_LEFT, 21);
  assert.equal(EXPLOSION_REASON_SUMMARY_BG_OFFSET_TOP, 5);
  assert.equal(EXPLOSION_REASON_SUMMARY_ICON_WIDTH, 42);
  assert.equal(EXPLOSION_REASON_SUMMARY_ICON_HEIGHT, 48);
  assert.equal(EXPLOSION_REASON_SUMMARY_UNIT_FONT_SIZE, 12);
  assert.equal(EXPLOSION_REASON_SCROLLBAR_TRACK_WIDTH, 580);
  assert.equal(EXPLOSION_REASON_SCROLLBAR_TOP_MARGIN, 24);
  assert.equal(EXPLOSION_REASON_SCROLLBAR_COLOR, '#125a92');
});

test('getExplosionReasonScrollbarMetrics 计算当前 Figma 态 thumb 宽度', () => {
  const scrollWidth = EXPLOSION_REASON_CARD_WIDTH * 4 + EXPLOSION_REASON_CARD_GAP * 3;
  const metrics = getExplosionReasonScrollbarMetrics({
    clientWidth: 1535,
    scrollLeft: 0,
    scrollWidth,
  });

  assert.equal(metrics.visible, true);
  assert.equal(metrics.thumbWidth, 506);
  assert.equal(metrics.thumbOffset, 0);
});
