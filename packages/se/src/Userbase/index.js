import React, { useEffect, useMemo, useState } from 'react';
import { Container, MyEmpty, PieChart } from '@vtx/co';
import { fetchUserbaseUserTypeData } from '../service/service';
import {
  DEFAULT_USERBASE_STATE,
  normalizeUserbaseData,
  normalizeUserbaseTotal,
  USERBASE_TITLE,
} from './logic';
import './index.less';

const prefix = 'se-userbase';

export default function Userbase(props = {}) {
  const {
    data,
    title = USERBASE_TITLE,
    total,
    className = '',
    style,
    bodyClassName = '',
  } = props;
  const [remoteState, setRemoteState] = useState(DEFAULT_USERBASE_STATE);

  useEffect(() => {
    if (data) {
      return undefined;
    }

    let cancelled = false;

    async function loadData() {
      const response = await fetchUserbaseUserTypeData();

      if (!cancelled) {
        setRemoteState(response);
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [data]);

  const chartData = useMemo(
    () => normalizeUserbaseData(data || remoteState.data),
    [data, remoteState.data],
  );
  const chartTotal = useMemo(
    () => normalizeUserbaseTotal(total ?? remoteState.total),
    [total, remoteState.total],
  );

  return (
    <Container
      title={title}
      className={`${prefix}${className ? ` ${className}` : ''}`}
      bodyClassName={`${prefix}-body${bodyClassName ? ` ${bodyClassName}` : ''}`}
      style={style}
    >
      {chartData.length > 0 ? (
        <PieChart
          data={chartData}
          total={chartTotal}
          gap={0}
          unit="个"
          totalLabel="总数(户)"
          chartSize={130}
          legendWidth={225}
          legendScrollCount={4}
          className={`${prefix}-chart`}
        />
      ) : (
        <MyEmpty type="charts" className={`${prefix}-empty`} />
      )}
    </Container>
  );
}
