import React from 'react';
import { TroubleInfo } from '@vtx/co';

const primaryText = (
  <>
    夜间最小流量(MNF)异常升高，环比增加
    <span className="co-trouble-info-highlight">25%</span>
    ，判定存在物理漏损。 结合管网铺设年限分析，判断为管网老化导致的暗漏可能性较大。
  </>
);

const secondaryText =
  '部分大用户用水量存在异常波动，表观损失指数偏高， 建议开展专项稽查行动';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        width: 1920,
        maxWidth: '100%',
      }}
    >
      <div style={{ display: 'flex', width: '100%' }}>
        <TroubleInfo theme="primary" style={{ flex: 1 }}>
          {primaryText}
        </TroubleInfo>
        <TroubleInfo theme="secondary" text={secondaryText} style={{ flex: 1 }} />
      </div>
    </div>
  );
}
