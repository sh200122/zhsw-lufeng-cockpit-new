import { LineStatistics } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: 'rgba(26, 33, 42, 0.7)',
        padding: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <LineStatistics label="供水厂" value={1} unit="座" />
    </div>
  );
}
