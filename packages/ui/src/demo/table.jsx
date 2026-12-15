import { Table } from '@vtx/ui';

function compareRatio(a, b) {
  const parse = (value) => {
    if (value === '-' || value == null || value === '') {
      return Number.NEGATIVE_INFINITY;
    }
    return parseFloat(String(value).replace('%', '')) || 0;
  };

  return parse(a) - parse(b);
};

const columns = [
  {
    title: '序号',
    dataIndex: 'index',
    width: 52,
    align: 'center',
  },
  {
    title: '日期',
    dataIndex: 'date',
    width: 113,
  },
  {
    title: '夜间最小流量',
    dataIndex: 'minFlow',
    width: 126,
  },
  {
    title: '上周周期',
    dataIndex: 'lastWeekPeriod',
    width: 85,
  },
  {
    title: '较上周同期增加比例',
    dataIndex: 'increaseRatioA',
    width: 124,
    sorter: (a, b) => compareRatio(a.increaseRatioA, b.increaseRatioA),
  },
  {
    title: '较上周同期增加比例',
    dataIndex: 'increaseRatioB',
    width: 124,
    sorter: (a, b) => compareRatio(a.increaseRatioB, b.increaseRatioB),
  },
  {
    title: '变化趋势',
    dataIndex: 'trend',
    width: 85,
  },
];

const dataSource = Array.from({ length: 15 }, (_, index) => ({
  key: String(index + 1),
  index: index + 1,
  date: `2026-06-${String(15 - index).padStart(2, '0')}`,
  minFlow: `${(1.2 + index * 0.03).toFixed(2)}m³/h`,
  lastWeekPeriod: `${(1.1 + index * 0.02).toFixed(2)}m³/h`,
  increaseRatioA: `${(3 + index * 0.4).toFixed(2)}%`,
  increaseRatioB: `${((index % 2 === 0 ? 1 : -1) * (2 + index * 0.3)).toFixed(2)}%`,
  trend: index % 3 === 0 ? '连续三天增加' : '波动',
}));

export default function () {
  return (
    <div
      style={{
        padding: 16,
        background: '#06162d',
      }}
    >
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination
        scroll={{ x: 762 }}
      />
    </div>
  );
}
