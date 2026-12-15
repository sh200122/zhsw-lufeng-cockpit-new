import React, { useState } from 'react';
import dayjs from 'dayjs';
import { Wrap } from '@vtx/co';
import {
  BusinessPerformanceLayout,
  CSMap,
  EfficientMarketingRightLayout,
  LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID,
  LeakageReasonInvestigationModal,
  mergeFacilityMapDotLayers,
} from '@vtx/se';
import robotImg from './assets/robbot.png';
import './index.less';

const prefix = 'efficient-marketing';

export default function EfficientMarketing() {
  const [leakageReasonModalVisible, setLeakageReasonModalVisible] = useState(false);
  const [monthValue, setMonthValue] = useState(dayjs().startOf('month'));

  return (
    <div className={prefix}>
      <div className={`${prefix}-center`}>
        <CSMap
          height="100%"
          width="100%"
          configPath="/DispatchCockpit"
          hidePopupTable
          processLayerConfig={mergeFacilityMapDotLayers}
          activeLayers={['areaLevel3']}
          layerToggleStyle={{
            display: 'none',
          }}
          fitViewScreenOffset={0.08}
        />
      </div>

      <Wrap className={`${prefix}-left`} placement="left">
        <BusinessPerformanceLayout />
      </Wrap>

      <Wrap className={`${prefix}-right`} placement="right">
        <EfficientMarketingRightLayout
          monthValue={monthValue}
          onMonthChange={setMonthValue}
        />
      </Wrap>

      <button
        type="button"
        className={`${prefix}-robot`}
        aria-label="漏损原因排查"
        onClick={() => setLeakageReasonModalVisible(true)}
      >
        <img src={robotImg} alt="" />
      </button>

      <LeakageReasonInvestigationModal
        visible={leakageReasonModalVisible}
        onClose={() => setLeakageReasonModalVisible(false)}
        partitionId={LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID}
        timeType="month"
        timeValue={monthValue.format('YYYY-MM-DD')}
        month={monthValue.format('YYYY-MM')}
      />
    </div>
  );
}
