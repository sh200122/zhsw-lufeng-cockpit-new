import { Image } from '@vtx/ui';

const demoSrc = require('../Icon/assets/fwmj.png');

export default function () {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
      <Image src={demoSrc} width={64} height={64} alt="demo" />
    </div>
  );
}
