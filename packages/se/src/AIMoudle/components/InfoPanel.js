import React from 'react';
import classNames from 'classnames';
import { QuestionCircleOutlined } from '@ant-design/icons';
import './InfoPanel.less';

const prefix = 'se-ai-moudle-info-panel';

function InfoRow(props) {
  const { label, value, valueClassName, highlight = false } = props;

  return (
    <div className={`${prefix}-row`}>
      <span className={`${prefix}-label`}>{label}：</span>
      <span
        className={classNames(
          `${prefix}-value`,
          highlight && `${prefix}-value-highlight`,
          valueClassName,
        )}
      >
        {value}
      </span>
    </div>
  );
}

function InfoRowSplit(props) {
  const { left, right } = props;

  return (
    <div className={`${prefix}-row-split`}>
      <InfoRow {...left} />
      <div className={`${prefix}-row-right`}>
        <span className={`${prefix}-label`}>{right.label}</span>
        {right.tip ? (
          <QuestionCircleOutlined className={`${prefix}-tip`} title={right.tip} />
        ) : null}
        <span className={`${prefix}-label`}>：</span>
        <span className={`${prefix}-value`}>{right.value}</span>
      </div>
    </div>
  );
}

export default function InfoPanel(props) {
  const { rows = [], className } = props;

  return (
    <div className={classNames(prefix, className)}>
      {rows.map((row) => {
        if (row.type === 'split') {
          return <InfoRowSplit key={row.key} left={row.left} right={row.right} />;
        }

        return (
          <InfoRow
            key={row.key || row.label}
            label={row.label}
            value={row.value}
            highlight={row.highlight}
          />
        );
      })}
    </div>
  );
}
