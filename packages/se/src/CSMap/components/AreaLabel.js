import React from 'react';
import classNames from 'classnames';
import { buildAccentStyle } from '../utils/labelAccent';
import titleBg from '../assets/title.png';
import footerBg from '../assets/footer.png';
import './AreaLabel.less';

const LABEL_WIDTH = 149;

/**
 * 片区中心标签（Figma 1073:8309）
 */
export default function AreaLabel(props) {
  const {
    title,
    metricLabel = '上月漏损率',
    metricValue = '-',
    accentColor = '#008efe',
    className,
  } = props;

  if (!title) {
    return null;
  }

  const accentStyle = buildAccentStyle(accentColor);

  return (
    <div
      className={classNames('se-cs-map-area-label', className)}
      style={{ ...accentStyle, width: LABEL_WIDTH }}
    >
      <div className="se-cs-map-area-label__panel">
        <div className="se-cs-map-area-label__header">
          <img src={titleBg} alt="" className="se-cs-map-area-label__header-bg" />
          <span className="se-cs-map-area-label__title">{title}</span>
        </div>
        <div className="se-cs-map-area-label__body">
          <div className="se-cs-map-area-label__metric">
            <span className="se-cs-map-area-label__metric-label">{metricLabel}</span>
            <span className="se-cs-map-area-label__metric-colon">：</span>
            <span
              className={classNames('se-cs-map-area-label__metric-value', {
                'se-cs-map-area-label__metric-value--placeholder': metricValue === '-',
              })}
            >
              {metricValue}
            </span>
          </div>
          <img src={footerBg} alt="" className="se-cs-map-area-label__footer-bg" />
        </div>
      </div>
    </div>
  );
}
