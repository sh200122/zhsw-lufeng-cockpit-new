import React from 'react';
import classNames from 'classnames';
import { LEVEL_THEMES } from '../constants';
import './PredictionCard.less';

const prefix = 'se-ai-moudle-prediction-card';

function LevelBadge({ level }) {
  const theme = LEVEL_THEMES[level] || LEVEL_THEMES.III;

  return (
    <span
      className={`${prefix}-level`}
      style={{
        borderColor: theme.borderColor,
        boxShadow: `0 1.4px 3.5px ${theme.glowColor}, inset 0 0 11.2px ${theme.insetShadow}`,
      }}
    >
      {theme.label}
    </span>
  );
}

export default function PredictionCard(props) {
  const {
    level,
    title,
    statusLabel = '大概率爆管',
    occurTime,
    target,
    active = false,
    className,
    onClick,
    ...otherProps
  } = props;

  return (
    <div
      className={classNames(prefix, active && `${prefix}-active`, className)}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      {...otherProps}
    >
      <div className={`${prefix}-content`}>
        <div className={`${prefix}-title-row`}>
          <div className={`${prefix}-title-left`}>
            <LevelBadge level={level} />
            <span className={`${prefix}-title`}>{title}</span>
          </div>
          {statusLabel ? (
            <span className={`${prefix}-status`}>{statusLabel}</span>
          ) : null}
        </div>
        {occurTime ? (
          <p className={`${prefix}-meta`}>发生时间: {occurTime}</p>
        ) : null}
        {target ? (
          <p className={`${prefix}-meta`}>预测爆管对象: {target}</p>
        ) : null}
      </div>
    </div>
  );
}

export { LevelBadge };
