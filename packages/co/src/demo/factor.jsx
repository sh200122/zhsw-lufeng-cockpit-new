import { Factor } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: 'rgba(26, 33, 42, 0.7)',
        padding: 24,
        display: 'flex',
        gap: 48,
      }}
    >
      <Factor label="供水管网" theme="cyan" value={30964} unit="条" />
      <Factor label="水厂生产数据" theme="green" value={200.3} unit="t" />
    </div>
  );
}
