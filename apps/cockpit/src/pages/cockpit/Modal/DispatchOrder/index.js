import React, { useEffect, useMemo, useState } from 'react';
import qs from 'qs';
import { getVtxToken } from '@vtx/utils';
import { commonService } from '@/service/commonService';

const { tenantId, userId, token } = getVtxToken() || {};

function resolveBaseUrl() {
  if (process.env.NODE_ENV === 'development') {
    return 'http://183.129.170.219:8099';
  }

  return location.origin;
}

const getAddress = (val) => {
  const {
    userName,
    onCancel,
    visible,
    modalType,
    title,
    id,
    alarmId,
    ...dispatchParams
  } = val;

  const baseUrl = resolveBaseUrl();
  const path = '/zhxt/#/workbenchhAdd';
  const params = {
    ...dispatchParams,
    tenantId,
    userId,
    token,
    theme: 'dark',
    userName,
  };

  const query = qs.stringify(
    Object.fromEntries(
      Object.entries(params).filter(
        ([, value]) => value !== undefined && value !== null && value !== '',
      ),
    ),
    { encode: true },
  );

  return `${baseUrl}${path}?${query}`;
};

const DispatchOrder = (props) => {
  const { onCancel, userId: propsUserId, ...otherProps } = props;
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const onMessage = (e) => {
      if (e?.data?.includes?.('close')) {
        onCancel?.();
      }
    };

    window.addEventListener('message', onMessage);

    return () => {
      window.removeEventListener('message', onMessage);
    };
  }, [onCancel]);

  useEffect(() => {
    commonService.getPeopleInfoByUserId({}).then((res) => {
      if (res?.result === 0) {
        const data = res?.data || {};
        const cachedUserName =
          (localStorage.getItem('userInfo') &&
            JSON.parse(localStorage.getItem('userInfo')).userName) ||
          '';
        setUserName(data?.staffName || cachedUserName || '');
      }
    });
  }, [propsUserId]);

  const src = useMemo(
    () => getAddress({ ...otherProps, userName }),
    [otherProps, userName],
  );

  return (
    <iframe
      width="100%"
      height="100%"
      frameBorder="0"
      src={src}
      title="工单上报"
      style={{ display: 'block', width: '100%', height: '100%', border: 'none' }}
    />
  );
};

export default DispatchOrder;
