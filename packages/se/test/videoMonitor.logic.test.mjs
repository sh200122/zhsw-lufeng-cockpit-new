import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildChannelsByNode,
  findFirstDevice,
  findNodeById,
  normalizeVideoTreeData,
} from '../src/VideoMonitor/logic.js';

test('normalizeVideoTreeData maps node fields for tree select', () => {
  const result = normalizeVideoTreeData([
    {
      id: 'group-1',
      name: '分组',
      nodeType: 'VideoPlace',
      children: [
        {
          id: 'device-1',
          name: '设备1',
          nodeType: 'VideoDevice',
          attributes: { isOnline: 'true' },
        },
      ],
    },
  ]);

  assert.equal(result[0].title, '分组');
  assert.equal(result[0].disabled, true);
  assert.equal(result[0].children[0].value, 'device-1');
  assert.equal(result[0].children[0].disabled, false);
});

test('findFirstDevice returns first video device node', () => {
  const result = findFirstDevice([
    {
      id: 'group-1',
      children: [
        { id: 'device-1', nodeType: 'VideoDevice' },
        { id: 'device-2', nodeType: 'VideoDevice' },
      ],
    },
  ]);

  assert.equal(result.id, 'device-1');
});

test('findNodeById finds nested node', () => {
  const result = findNodeById(
    [
      {
        id: 'group-1',
        children: [{ id: 'channel-1', nodeType: 'VideoChannel' }],
      },
    ],
    'channel-1',
  );

  assert.equal(result.id, 'channel-1');
});

test('buildChannelsByNode expands device children and preserves channel node', () => {
  const fromDevice = buildChannelsByNode({
    nodeType: 'VideoDevice',
    children: [
      { id: 'channel-1', name: '通道1' },
      { id: 'channel-2', name: '通道2' },
    ],
  });
  const fromChannel = buildChannelsByNode({
    id: 'channel-3',
    name: '通道3',
    nodeType: 'VideoChannel',
  });

  assert.equal(fromDevice.length, 2);
  assert.deepEqual(fromChannel, [{ id: 'channel-3', name: '通道3' }]);
});
