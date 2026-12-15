import React from 'react';
import { MarketingContainer } from '@vtx/co';

function Placeholder({ children, height = 194 }) {
  return (
    <div
      style={{
        height,
        border: '1px dashed rgba(87, 173, 246, 0.35)',
        borderRadius: 4,
        color: 'rgba(255, 255, 255, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 14,
      }}
    >
      {children}
    </div>
  );
}

function DateExtra() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        height: 32,
        padding: '0 12px',
        borderRadius: 8,
        background: '#0b588e',
        color: '#fff',
        fontSize: 14,
        lineHeight: '14px',
        whiteSpace: 'pre-wrap',
      }}
    >
      2025-06  ~  2026-06
    </div>
  );
}

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <MarketingContainer title="基本信息" width={692} height={274}>
        <Placeholder>内容区域</Placeholder>
      </MarketingContainer>

      <MarketingContainer
        title="投诉指数"
        extra={<DateExtra />}
        width={692}
        height={274}
      >
        <Placeholder>内容区域</Placeholder>
      </MarketingContainer>

      <MarketingContainer
        title="抄表异常原因"
        subTitle="自动核算抄表完成率，溯源漏抄估抄带来的数据偏差，精细化压降账务类产销差损耗。"
        titleType="special"
        width={692}
        height={274}
      >
        <Placeholder>内容区域</Placeholder>
      </MarketingContainer>
    </div>
  );
}
