import React, { useMemo } from 'react';
import classNames from 'classnames';
import { Image } from '@vtx/ui';
import contentBubble from '../assets/contentBubble.svg';
import PanelShell from '../components/PanelShell';
import { DEFAULT_SUGGESTIONS, DEFAULT_TITLE } from '../constants';
import './index.less';

const prefix = 'se-precision-marketing-ai-content';

export default function PrecisionMarketingAIContent(props) {
  const {
    title = DEFAULT_TITLE,
    suggestions = DEFAULT_SUGGESTIONS,
    showRobot = true,
    className,
    onClose,
    ...otherProps
  } = props;

  const paragraphs = useMemo(
    () => (Array.isArray(suggestions) ? suggestions : DEFAULT_SUGGESTIONS),
    [suggestions],
  );

  return (
    <PanelShell
      className={classNames(prefix, className)}
      showClose
      showRobot={showRobot}
      onClose={onClose}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        <h3 className={`${prefix}-title`}>{title}</h3>
      </div>

      <div className={`${prefix}-bubble`}>
        <Image
          src={contentBubble}
          alt=""
          wrapperClassName={`${prefix}-bubble-bg`}
          width={324}
          height={313}
        />
        <div className={`${prefix}-text`}>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={`${prefix}-paragraph`}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </PanelShell>
  );
}
