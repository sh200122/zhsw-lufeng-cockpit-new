import { CapsuleButton } from '@vtx/ui';

export default function () {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        padding: 16,
        background: '#071428',
      }}
    >
      <CapsuleButton onClick={() => {}}>供水调度</CapsuleButton>
      <CapsuleButton onClick={() => {}}>数据总览</CapsuleButton>
    </div>
  );
}
