import { Container, Factor, Wrap } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        position: 'relative',
        width: 1000,
        height: 400,
        background: 'rgba(26, 33, 42, 0.7)',
        padding: 24,
      }}
    >
      <Wrap
        placement="left"
        style={{ position: 'absolute', left: 0, top: 0, '--co-wrap-mask-top': '0px' }}
      >
        <Container title="原水">
          <Factor label="总库容" value={1.47} unit="亿m³" />
        </Container>
      </Wrap>
      <Wrap
        placement="right"
        style={{ position: 'absolute', right: 0, top: 0, '--co-wrap-mask-top': '0px' }}
      >
        <Container title="供水">
          <Factor label="供水" value={100} unit="万吨" />
        </Container>
        <Container title="用水">
          <Factor label="用水户" value={1528} unit="户" />
        </Container>
      </Wrap>
    </div>
  );
}
