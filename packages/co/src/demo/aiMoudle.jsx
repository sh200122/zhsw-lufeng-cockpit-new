import { AIMoudle } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: 'rgba(26, 33, 42, 0.7)',
        padding: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 160,
        gap: 20,
      }}
    >
      <AIMoudle label="生产助手" />
      <AIMoudle label="用户专家" />
    </div>
  );
}
