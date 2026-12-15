import { FactorLeakage } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: 'rgba(26, 33, 42, 0.7)',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <FactorLeakage
        theme="blue"
        size="large"
        label="累计使用物资"
        value={9521}
        unit="种"
        icon="ljsywz"
      />
      <FactorLeakage
        theme="cyan"
        size="large"
        label="累计使用物资金额"
        value={19265}
        unit="元"
        icon="ljsywzje"
      />
      <FactorLeakage
        theme="green"
        size="small"
        label="未抄"
        value={2367}
        unit="个"
        icon="gc"
      />
      <FactorLeakage
        theme="gold"
        size="small"
        label="估抄"
        value={2367}
        unit="个"
        icon="wc"
      />
    </div>
  );
}
