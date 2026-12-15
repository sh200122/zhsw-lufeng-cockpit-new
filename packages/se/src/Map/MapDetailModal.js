import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { CloseOutlined } from '@ant-design/icons';
import { Spin } from 'antd';
import { getVtxToken } from '@vtx/utils';
import qs from 'qs';

const prefix = 'se-map-detail-modal';

function buildDetailModalUrl({ path, type, id, title }) {
  const { tenantId, userId, token } = getVtxToken() || {};
  const base = typeof window !== 'undefined' ? window.location.origin : '';

  const query = qs.stringify({
    isIframe: true,
    tenantId,
    userId,
    token,
    access_token: token,
    theme: 'dark',
    type,
    id,
    title,
    objectId: 'ssss',
  });

  return `${base}${path}?${query}`;
}

export default function MapDetailModal(props) {
  const {
    visible,
    type,
    id,
    title,
    path = '/zhsw-jcss-web/#/WaterModal',
    width = 1250,
    height = '69%',
    onClose,
    className,
  } = props;

  const [loading, setLoading] = useState(true);

  const src = useMemo(() => {
    if (!visible || !id) {
      return '';
    }

    return buildDetailModalUrl({ path, type, id, title });
  }, [visible, path, type, id, title]);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    const handleMessage = (event) => {
      if (event?.data === 'onClose') {
        onClose?.();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [visible, onClose]);

  useEffect(() => {
    if (visible) {
      setLoading(true);
    }
  }, [visible, src]);

  if (!visible) {
    return null;
  }

  return (
    <div className={classNames(prefix, className)}>
      <div className={`${prefix}-mask`} onClick={onClose} />
      <div className={`${prefix}-panel`} style={{ width, height }}>
        <div className={`${prefix}-header`}>
          <div className={`${prefix}-title`} title={title}>
            {title || '详情'}
          </div>
          <CloseOutlined className={`${prefix}-close`} onClick={onClose} />
        </div>
        <div className={`${prefix}-body`}>
          <Spin spinning={loading}>
            <iframe
              title={title || '详情'}
              src={src}
              className={`${prefix}-iframe`}
              frameBorder="0"
              onLoad={() => setLoading(false)}
            />
          </Spin>
        </div>
      </div>
    </div>
  );
}
