import React from 'react';
import { FactorLevel } from '@vtx/co';
import './factorLevel.less';

export default function () {
  return (
    <div className="co-factor-level-demo">
      <FactorLevel theme="blue" label="用水特征" icon="ystz" level={3} />
      <FactorLevel theme="cyan" label="客诉行为" icon="ksxw" level={3} />
      <FactorLevel theme="green" label="履约行为" icon="lyxw" level={2} />
    </div>
  );
}
