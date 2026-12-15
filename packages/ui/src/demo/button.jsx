import { Button } from '@vtx/ui';

export default function () {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 16,
        background: '#06162d',
      }}
    >
      <Button onClick={() => {}}>派单</Button>
      <Button onClick={() => {}}>解除</Button>
    </div>
  );
}
