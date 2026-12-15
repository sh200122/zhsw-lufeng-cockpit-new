import React, { useEffect, useMemo, useState } from 'react';
import { getVtxToken } from '@vtx/utils';
import './index.less';

function getRuntimeValue(key) {
  const tokenValue = getVtxToken(key);
  if (tokenValue) {
    return tokenValue;
  }

  const href = window.location.href || '';
  const [, query = ''] = href.split('?');
  const search = new URLSearchParams(query.split('#')[0] || '');
  return search.get(key) || '';
}

export default function VideoIframe(props) {
  const { videoChannelId = '', className = '', style, isHistory = false } = props;
  const [isLoading, setIsLoading] = useState(true);

  const videoUrl = useMemo(() => {
    const origin = window.location.origin;
    if (isHistory) {
      return `${origin}/vis/video/VIS_H5/businessHis.html?`;
    }
    return `${origin}/vis-reborn/#/business?`;
  }, [isHistory]);

  const tenantId = getRuntimeValue('tenantId');
  const token = getRuntimeValue('token');

  useEffect(() => {
    setIsLoading(true);
  }, [videoChannelId, isHistory]);

  if (!videoChannelId) {
    return null;
  }

  return (
    <div className={`se-video-monitor-iframe-wrapper ${className}`.trim()} style={style}>
      {isLoading ? (
        <div className="se-video-monitor-iframe-loading">
          <span className="se-video-monitor-iframe-spinner" />
          <span className="se-video-monitor-iframe-loading-text">正在加载中...</span>
        </div>
      ) : null}
      <iframe
        src={`${videoUrl}tenantId=${tenantId}&videoChannelId=${videoChannelId}&token=${token}`}
        frameBorder="0"
        width="580"
        height="300"
        scrolling="no"
        allowFullScreen
        allow="autoplay"
        style={{ borderRadius: 16 }}
        onLoad={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />
    </div>
  );
}
