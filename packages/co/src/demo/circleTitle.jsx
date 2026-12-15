import { CircleTitle } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <CircleTitle title="企业内部价值" />
      <CircleTitle title="供水保障能力" />
    </div>
  );
}
