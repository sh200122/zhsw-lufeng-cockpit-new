import React, { useCallback, useState } from 'react';
import PrecisionMarketingAIContent from './Content';
import RobotMascot from './components/RobotMascot';
import './Panel.less';

const prefix = 'se-precision-marketing-ai-flow';

export default function PrecisionMarketingAIPanel(props) {
  const {
    className,
    onClose,
    ...contentProps
  } = props;

  const [panelOpen, setPanelOpen] = useState(false);

  const handlePanelClose = useCallback(() => {
    setPanelOpen(false);
    onClose?.();
  }, [onClose]);

  if (!panelOpen) {
    return (
      <div
        className={[prefix, `${prefix}--launcher`, className].filter(Boolean).join(' ')}
      >
        <div className={`${prefix}-anchor`}>
          <RobotMascot variant="launcher" clickable onClick={() => setPanelOpen(true)} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={[prefix, `${prefix}--open`, className].filter(Boolean).join(' ')}
    >
      <div className={`${prefix}-anchor`}>
        <div className={`${prefix}-panel-wrap`}>
          <PrecisionMarketingAIContent
            onClose={handlePanelClose}
            {...contentProps}
          />
        </div>
        <div className={`${prefix}-robot-slot`} aria-hidden />
      </div>
    </div>
  );
}
