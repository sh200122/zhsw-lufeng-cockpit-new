import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import arrow from './assets/arrow.png';
import './index.less';

const prefix = 'co-suggestion-info';

export default function SuggestionInfo(props) {
  const {
    text,
    children,
    arrowSrc,
    block = false,
    className,
    style,
    ...otherProps
  } = props;

  const content = children ?? text;

  if (content == null || content === '') {
    return null;
  }

  return (
    <div
      className={classNames(prefix, { [`${prefix}-block`]: block }, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-inner`}>
        <Image
          src={arrowSrc || arrow}
          alt=""
          wrapperClassName={`${prefix}-arrow`}
          width={9}
          height={16}
        />
        {typeof content === 'string' || typeof content === 'number' ? (
          <Text text={content} className={`${prefix}-text`} />
        ) : (
          <div className={`${prefix}-text`}>{content}</div>
        )}
      </div>
    </div>
  );
}
