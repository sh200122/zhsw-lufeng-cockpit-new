import { FactorVerticalLine } from '@vtx/co';

export default function () {
  return (
    <div style={{ background: 'rgba(26, 33, 42, 0.7)', padding: 24 }}>
      <FactorVerticalLine
        label="总库容"
        icon="zkr"
        value={1.4707}
        unit="亿m³"
      />
    </div>
  );
}
