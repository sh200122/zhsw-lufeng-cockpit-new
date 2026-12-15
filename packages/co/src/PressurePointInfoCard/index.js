import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import './index.less';

const prefix = 'co-pressure-point-info-card';

const DEFAULT_ITEMS = [
  { label: '类别', value: '用户求助/庭院管道漏水' },
  { label: '来电电话', value: '152****2566' },
  { label: '备注', value: '易家村靠近侏罗纪大街边有主管漏水' },
];

export default function PressurePointInfoCard(props) {
  const {
    time,
    title,
    datetime,
    iconSrc,
    items = DEFAULT_ITEMS,
    className,
    style,
    ...otherProps
  } = props;

  const displayTime = time ?? title ?? datetime;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        <span className={`${prefix}-header-accent`} aria-hidden />
        <div className={`${prefix}-header-bg`}>
          {iconSrc ? (
            <Image
              src={iconSrc}
              alt=""
              wrapperClassName={`${prefix}-icon ${prefix}-icon-image`}
              width={38}
              height={38}
            />
          ) : (
            <span className={`${prefix}-icon`} aria-hidden />
          )}
          {displayTime != null && displayTime !== '' && (
            <Text text={displayTime} className={`${prefix}-time`} />
          )}
        </div>
      </div>
      <div className={`${prefix}-body`}>
        {items.map((item, index) => (
          <div
            key={item.key || item.label || index}
            className={`${prefix}-row`}
          >
            <span className={`${prefix}-label`}>
              <span className={`${prefix}-label-text`}>{item.label}</span>
              <span className={`${prefix}-label-colon`}>：</span>
            </span>
            {item.value != null && item.value !== '' && (
              <Text text={item.value} className={`${prefix}-value`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
