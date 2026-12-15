import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { CircleTitle, Container, MyEmpty, ThreeDBarChart } from '@vtx/co';
import { GDTable } from '@vtx/ui';
import { fetchCustomerOrderOverviewData } from '../service/service';
import {
  CUSTOMER_ORDER_OVERVIEW_HANDLING_TITLE,
  CUSTOMER_ORDER_OVERVIEW_TITLE,
  CUSTOMER_ORDER_OVERVIEW_TREND_TITLE,
  CUSTOMER_ORDER_OVERVIEW_TABLE_COLUMNS,
  normalizeCustomerOrderOverviewRows,
  normalizeCustomerOrderOverviewTrendData,
} from './logic';
import './index.less';

const prefix = 'se-customer-order-overview';

function CustomerOrderMetricRows({ rows }) {
  if (!rows.length) {
    return <MyEmpty type="data" className={`${prefix}-table-empty`} />;
  }

  return (
    <GDTable
      className={`${prefix}-metric-table`}
      columns={CUSTOMER_ORDER_OVERVIEW_TABLE_COLUMNS}
      dataSource={rows}
      rowKey="key"
    />
  );
}

export default function CustomerOrderOverview(props = {}) {
  const {
    title = CUSTOMER_ORDER_OVERVIEW_TITLE,
    handlingTitle = CUSTOMER_ORDER_OVERVIEW_HANDLING_TITLE,
    trendTitle = CUSTOMER_ORDER_OVERVIEW_TREND_TITLE,
    tableRows,
    trendData,
    requestParams,
    className,
    style,
    ...otherProps
  } = props;
  const [remoteData, setRemoteData] = useState(null);

  useEffect(() => {
    if (tableRows && trendData) {
      return undefined;
    }

    let canceled = false;
    setRemoteData(null);
    fetchCustomerOrderOverviewData(requestParams)
      .then((data) => {
        if (!canceled) {
          setRemoteData(data);
        }
      })
      .catch(() => {
        if (!canceled) {
          setRemoteData(null);
        }
      });

    return () => {
      canceled = true;
    };
  }, [requestParams, tableRows, trendData]);

  const rows = useMemo(
    () => normalizeCustomerOrderOverviewRows(tableRows ?? remoteData?.tableRows ?? []),
    [remoteData, tableRows],
  );
  const chartData = useMemo(
    () => normalizeCustomerOrderOverviewTrendData(trendData ?? remoteData?.trendData ?? []),
    [remoteData, trendData],
  );

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <CircleTitle title={title} className={`${prefix}-title`} />

      <div className={`${prefix}-sections`}>
        <Container
          title={handlingTitle}
          className={`${prefix}-container ${prefix}-handling-container`}
          bodyClassName={`${prefix}-body ${prefix}-handling-body`}
        >
          <CustomerOrderMetricRows rows={rows} />
        </Container>

        <Container
          title={trendTitle}
          className={`${prefix}-container ${prefix}-trend-container`}
          bodyClassName={`${prefix}-body ${prefix}-trend-body`}
        >
          {chartData.length > 0 ? (
            <ThreeDBarChart
              className={`${prefix}-trend-chart`}
              variant="single"
              data={chartData}
              legend={['工单数量']}
              colors={{
                actual: '#249af8',
              }}
              yAxisName="(件)"
              unit="件"
              rateUnit=""
              yAxisMin={0}
              yAxisMax={100}
              yAxisInterval={25}
              splitNumber={4}
              rateSplitNumber={4}
              barWidthRatio={0.54}
              smooth={false}
              gridLeft={0}
              gridRight={0}
              gridTop={8}
              gridBottom={24}
            />
          ) : (
            <MyEmpty type="charts" className={`${prefix}-chart-empty`} />
          )}
        </Container>
      </div>
    </div>
  );
}
