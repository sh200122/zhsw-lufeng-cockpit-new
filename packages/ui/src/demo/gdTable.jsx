import { GDTable } from '@vtx/ui';

const dataSource = [
  {
    key: 'thisYear',
    label: '今年',
    total: '7042',
    completed: '7042',
    satisfaction: '100%',
  },
  {
    key: 'lastYear',
    label: '去年',
    total: '8560',
    completed: '8560',
    satisfaction: '100%',
  },
  {
    key: 'beforeLastYear',
    label: '前年',
    total: '6039',
    completed: '6039',
    satisfaction: '100%',
  },
];

const columns = [
  {
    dataIndex: 'label',
    key: 'label',
    title: '',
    width: 94,
    variant: 'label',
  },
  {
    dataIndex: 'total',
    key: 'total',
    title: '工单总数',
    width: 100,
    variant: 'blue',
  },
  {
    dataIndex: 'completed',
    key: 'completed',
    title: '已办结',
    width: 100,
    variant: 'cyan',
  },
  {
    dataIndex: 'satisfaction',
    key: 'satisfaction',
    title: '满意度',
    width: 100,
    variant: 'green',
  },
];

export default function () {
  return (
    <div
      style={{
        padding: 16,
        background: '#06162d',
      }}
    >
      <GDTable columns={columns} dataSource={dataSource} />
    </div>
  );
}
