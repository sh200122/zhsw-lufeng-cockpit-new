import { Container, Factor } from '@vtx/co';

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
      <Container title="供水">
        <Factor label="供水" value={100} unit="万吨" />
      </Container>
      <Container title="用水" />
      <Container
        title="用户规模"
        extra={<span>2025-06 ~2026-06</span>}
      />
    </div>
  );
}
