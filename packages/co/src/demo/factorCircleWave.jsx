import { FactorCircleWave } from '@vtx/co';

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
      <FactorCircleWave
        label="吨水药耗"
        icon="ysh"
        theme="green"
        value={3.2}
        unit="kg/t"
        showLabelBg
      />
      <FactorCircleWave
        label="用水户"
        icon="ysh"
        theme="cyan"
        value={3.2}
        unit="万户"
      />
    </div>
  );
}
