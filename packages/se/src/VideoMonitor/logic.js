import React from 'react';
import { getVtxToken } from '@vtx/utils';

export function getRuntimeParam(key) {
  const tokenValue = getVtxToken(key);
  if (tokenValue) {
    return tokenValue;
  }

  const href = window.location.href || '';
  const [, query = ''] = href.split('?');
  const search = new URLSearchParams(query.split('#')[0] || '');
  return search.get(key) || '';
}

export function getRuntimeAuthContext() {
  const token = getRuntimeParam('token') || getRuntimeParam('access_token');
  const tenantId = getRuntimeParam('tenantId');
  const userId = getRuntimeParam('userId');

  return {
    token,
    access_token: token,
    tenantId,
    userId,
  };
}

export function ensureRuntimeSystemInfo() {
  const runtimeAuth = getRuntimeAuthContext();
  if (!runtimeAuth.token && !runtimeAuth.tenantId && !runtimeAuth.userId) {
    return runtimeAuth;
  }

  let currentSystemInfo = {};
  const rawSystemInfo = window.localStorage.getItem('systemInfo');
  if (rawSystemInfo) {
    try {
      currentSystemInfo = JSON.parse(decodeURIComponent(decodeURIComponent(rawSystemInfo)));
    } catch (error) {
      currentSystemInfo = {};
    }
  }

  const nextSystemInfo = {
    ...currentSystemInfo,
    ...(runtimeAuth.token ? { token: runtimeAuth.token, access_token: runtimeAuth.token } : null),
    ...(runtimeAuth.tenantId ? { tenantId: runtimeAuth.tenantId } : null),
    ...(runtimeAuth.userId ? { userId: runtimeAuth.userId } : null),
  };

  const hasChanged = ['token', 'access_token', 'tenantId', 'userId'].some(
    (key) => nextSystemInfo[key] !== currentSystemInfo[key],
  );

  if (hasChanged) {
    window.localStorage.setItem(
      'systemInfo',
      encodeURIComponent(encodeURIComponent(JSON.stringify(nextSystemInfo))),
    );
  }

  return nextSystemInfo;
}

export function normalizeVideoTreeData(data = []) {
  return data.map((item) => {
    const isSelectableNode = item?.nodeType === 'VideoDevice' || item?.nodeType === 'VideoChannel';
    const isOffline = item?.attributes?.isOnline === 'false';
    const children = Array.isArray(item?.children) ? normalizeVideoTreeData(item.children) : undefined;

    return {
      ...item,
      key: item?.id,
      value: item?.id,
      title: React.createElement(
        'span',
        {
          style: {
            color: '#fff',
            WebkitTextFillColor: '#fff',
            opacity: 1,
          },
        },
        item?.name,
      ),
      disabled: isSelectableNode ? Boolean(isOffline) : true,
      children,
    };
  });
}

export function findFirstDevice(data = []) {
  for (const node of data) {
    if (node?.nodeType === 'VideoDevice') {
      return node;
    }

    if (Array.isArray(node?.children) && node.children.length > 0) {
      const matched = findFirstDevice(node.children);
      if (matched) {
        return matched;
      }
    }
  }

  return null;
}

export function findNodeById(data = [], id) {
  if (!id) {
    return null;
  }

  for (const node of data) {
    if (node?.id === id) {
      return node;
    }

    if (Array.isArray(node?.children) && node.children.length > 0) {
      const matched = findNodeById(node.children, id);
      if (matched) {
        return matched;
      }
    }
  }

  return null;
}

export function buildChannelsByNode(node) {
  if (!node) {
    return [];
  }

  if (node.nodeType === 'VideoDevice' && Array.isArray(node.children)) {
    return node.children
      .map((item) => ({ id: item?.id, name: item?.name }))
      .filter((item) => Boolean(item.id));
  }

  if (node.nodeType === 'VideoChannel') {
    return [{ id: node.id, name: node.name }];
  }

  return [];
}

export function buildVideoMonitorRequestParams() {
  const runtimeAuth = getRuntimeAuthContext();
  return {
    tenantId: runtimeAuth.tenantId,
    userId: runtimeAuth.userId,
    t: Date.now(),
  };
}

export function buildVideoChannelRequestParams(channelId) {
  const runtimeAuth = getRuntimeAuthContext();

  return {
    tenantId: runtimeAuth.tenantId,
    userId: runtimeAuth.userId,
    parameters: JSON.stringify({
      tenantId: runtimeAuth.tenantId,
      userId: runtimeAuth.userId,
      videoChannelId: channelId,
    }),
  };
}

export function parseVideoChannelResponse(data) {
  if (!data) {
    return null;
  }

  if (Array.isArray(data)) {
    return data[0] || null;
  }

  if (typeof data === 'string') {
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed[0] || null : parsed;
    } catch (error) {
      return null;
    }
  }

  return data;
}

export function buildVideoPreviewRequestParams(channel) {
  const runtimeAuth = getRuntimeAuthContext();

  return {
    tenantId: runtimeAuth.tenantId,
    channelNum: channel?.channelNum,
    deviceId: channel?.videoDeviceId || channel?.deviceId,
  };
}

export function buildLivePlayerProps(channel, preview) {
  if (!channel || !preview?.url) {
    return null;
  }

  return {
    url: preview.url,
    beenHasVideo: preview.beenHasVideo,
    enableAgent: preview.enableAgent || false,
    channelId: channel.id || channel.videoChannelId || '',
    channelName: channel.name || channel.channelName || '',
    channelNum: channel.channelNum || preview.channelNum || '',
    deviceId: channel.videoDeviceId || channel.deviceId || preview.deviceId || '',
    deviceName: preview.deviceName || channel.deviceName || '',
    captureName: `${preview.deviceName || channel.deviceName || '视频'}-${
      preview.channelName || channel.name || channel.channelName || '通道'
    }`,
    cloudParams: preview.ptzType
      ? {
          query: {
            channelNum: channel.channelNum || preview.channelNum,
            deviceId: channel.videoDeviceId || channel.deviceId || preview.deviceId,
            tenantId: getRuntimeAuthContext().tenantId,
          },
          type:
            preview.ptzType === 1
              ? 'all'
              : preview.ptzType === 2
                ? 'onlyFocus'
                : preview.ptzType === 3
                  ? 'onlyRotate'
                  : 'none',
        }
      : { type: 'none' },
  };
}
