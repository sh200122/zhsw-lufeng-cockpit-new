import { ServiceQualityLayout } from '@vtx/se';
import './serviceQualityLayout.less';

export default function Demo() {
  return (
    <div className="se-service-quality-layout-demo">
      <ServiceQualityLayout
        workOrderAnalysisProps={{
          requestEnabled: false,
        }}
      />
    </div>
  );
}
