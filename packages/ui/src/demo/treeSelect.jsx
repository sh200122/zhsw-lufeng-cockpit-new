import { useState } from 'react';
import { TreeSelect } from '@vtx/ui';

const TREE_DATA = [
  {
    id: 'plant',
    key: 'plant',
    value: 'plant',
    title: '一体机房',
    disabled: true,
    children: [
      {
        id: 'device-1',
        key: 'device-1',
        value: 'device-1',
        title: '一体机房顶球机',
      },
      {
        id: 'device-2',
        key: 'device-2',
        value: 'device-2',
        title: '一体机房枪机',
      },
    ],
  },
];

export default function () {
  const [value, setValue] = useState('device-1');

  return (
    <div
      style={{
        padding: 16,
        background: '#06162d',
      }}
    >
      <TreeSelect treeData={TREE_DATA} value={value} onChange={setValue} />
    </div>
  );
}
