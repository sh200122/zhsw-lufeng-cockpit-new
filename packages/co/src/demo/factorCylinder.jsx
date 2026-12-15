import { FactorCylinder } from '@vtx/co';

export default function () {
  return (
    <div style={{ background: 'rgba(26, 33, 42, 0.7)', padding: 24 }}>
      <FactorCylinder label="服务面积" icon="fwmj" value={3536} unit="km²" />
      <FactorCylinder label="服务人口" icon="fwrk" value={35.36} unit="万人" />
    </div>
  );
}
