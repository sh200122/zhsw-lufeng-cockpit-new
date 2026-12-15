import React from 'react';
import classNames from 'classnames';
import './index.less';

const prefix = 'co-system-moudle';

function normalizeLines(text, lines) {
  if (lines != null && lines.length > 0) {
    return lines;
  }
  if (text == null || text === '') {
    return [];
  }
  if (typeof text !== 'string') {
    return [String(text)];
  }
  if (text.includes('\n')) {
    return text.split('\n').filter((line) => line !== '');
  }
  return text.split('').filter((char) => char.trim() !== '');
}

export default function SystemMoudle(props) {
  const {
    text,
    lines,
    size = 'large',
    bgSrc,
    className,
    style,
    onClick,
    ...otherProps
  } = props;

  const fillStyle = bgSrc
    ? { backgroundImage: `url(${bgSrc})` }
    : undefined;

  const textLines = normalizeLines(text, lines);

  return (
    <div
      className={classNames(prefix, `${prefix}-${size}`, className)}
      style={style}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      {...otherProps}
    >
      <div
        className={`${prefix}-fill`}
        style={fillStyle}
      />
      <span className={`${prefix}-border-left`} aria-hidden="true" />
      <span className={`${prefix}-border-right`} aria-hidden="true" />
      <div className={`${prefix}-text`}>
        {textLines.map((line, index) => (
          <span key={index} className={`${prefix}-line`}>{line}</span>
        ))}
      </div>
    </div>
  );
}
