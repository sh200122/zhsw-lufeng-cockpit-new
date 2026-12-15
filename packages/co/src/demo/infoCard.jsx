import React from 'react';
import { InfoCard } from '@vtx/co';

export default function () {
  return (
    <div style={{ background: '#06162d', padding: 24 }}>
      <InfoCard>
        近12个月水费平均回收率为
        <span className="co-info-card-num">82.2%</span>
        ，最高{' '}
        <span className="co-info-card-num">82.2%</span>
        ，最低{' '}
        <span className="co-info-card-num">82.2%</span>
        。建议推广多元化缴费方式：接入微信、支付宝、银行代扣、自助终端等，针对老年群体保留柜台现金支付的同时，提供网格员上门扫码服务。
      </InfoCard>
    </div>
  );
}
