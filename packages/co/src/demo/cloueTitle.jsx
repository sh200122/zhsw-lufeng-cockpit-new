import { CloueTitle } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: 'rgba(26, 33, 42, 0.7)',
        padding: 24,
        display: 'flex',
        gap: 24,
      }}
    >
      <CloueTitle title="常规云平台" />
      <CloueTitle title="AI赋能" />
    </div>
  );
}
