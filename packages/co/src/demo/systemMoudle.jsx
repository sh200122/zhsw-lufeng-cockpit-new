import { SystemMoudle } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: 'rgba(26, 33, 42, 0.7)',
        padding: 24,
        display: 'flex',
        gap: 24,
        alignItems: 'flex-start',
      }}
    >
      <SystemMoudle
        size="large"
        lines={['智', '慧', '营', '销', '管', '理']}
      />
      <SystemMoudle
        size="medium"
        lines={['DMA', '漏', '损', '识', '别']}
      />
      <SystemMoudle
        size="small"
        lines={['管', '网', 'GIS']}
      />
    </div>
  );
}
