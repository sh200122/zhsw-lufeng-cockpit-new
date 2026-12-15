import React from 'react';
import { SuggestionInfo } from '@vtx/co';

const shortText = '对该区域DN100以上阀门进行排查';
const longText =
  '立即组织听漏检测队伍，立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍立即组织听漏检测队伍';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        width: 720,
      }}
    >
      <SuggestionInfo text={shortText} />
      <SuggestionInfo text={longText} block />
    </div>
  );
}
