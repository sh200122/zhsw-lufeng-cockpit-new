import React from 'react';
import classNames from 'classnames';
import { NumberFlip, Text } from '@vtx/ui';
import './index.less';

const prefix = 'co-more-square-info';

function renderDigits(value, digitCount) {
  const text =
    value === undefined || value === null ? '' : String(value).replace(/\s/g, '');

  if (!text) {
    return Array.from({ length: digitCount }).map((_, index) => (
      <div key={`empty-${index}`} className={`${prefix}-digit`}>
        <span className={`${prefix}-digit-char`}>-</span>
      </div>
    ));
  }

  const chars = text.split('');
  const padded =
    chars.length >= digitCount
      ? chars.slice(-digitCount)
      : [...Array(digitCount - chars.length).fill('0'), ...chars];

  return padded.map((char, index) => (
    <div key={`${char}-${index}`} className={`${prefix}-digit`}>
      {/\d/.test(char) ? (
        <NumberFlip value={Number(char)} />
      ) : (
        <span className={`${prefix}-digit-char`}>{char}</span>
      )}
    </div>
  ));
}

export default function MoreSquareInfo(props) {
  const {
    value,
    unit,
    digitCount = 5,
    className,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const resolvedDigitCount = Math.max(1, Number(digitCount) || 5);

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-digits`}>
        {renderDigits(value, resolvedDigitCount)}
      </div>
      {unit != null && unit !== '' && (
        <Text text={unit} className={`${prefix}-unit`} style={unitStyle} />
      )}
    </div>
  );
}
