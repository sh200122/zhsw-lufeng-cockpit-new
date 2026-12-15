import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import arrow from './assets/arrow.png';
import circleBg from './assets/circleBg.png';
import leftBg from './assets/leftBg.png';
import rightBg from './assets/rightBg.png';
import { THEME_CONFIG, resolveTheme } from './logic';
import './index.less';

const prefix = 'co-trouble-info';

export default function TroubleInfo(props) {
  const {
    theme = 'primary',
    title,
    text,
    children,
    arrowSrc,
    circleBgSrc,
    leftBgSrc,
    rightBgSrc,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedTheme = resolveTheme(theme);
  const themeConfig = THEME_CONFIG[resolvedTheme];
  const displayTitle = title ?? themeConfig.label;
  const content = children ?? text;
  const panelBgSrc =
    resolvedTheme === 'primary'
      ? leftBgSrc || leftBg
      : rightBgSrc || rightBg;

  if (content == null || content === '') {
    return null;
  }

  return (
    <div
      className={classNames(prefix, `${prefix}-${resolvedTheme}`, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={panelBgSrc}
        alt=""
        wrapperClassName={`${prefix}-bg`}
        width={756}
        height={169}
      />

      <div className={`${prefix}-body`}>
        <div className={`${prefix}-icon-wrap`}>
          {displayTitle != null && displayTitle !== '' ? (
            <Text text={displayTitle} className={`${prefix}-title`} />
          ) : null}
          <Image
            src={circleBgSrc || circleBg}
            alt=""
            wrapperClassName={`${prefix}-circle`}
            width={150}
            height={75}
          />
        </div>

        <Image
          src={arrowSrc || arrow}
          alt=""
          wrapperClassName={`${prefix}-arrow`}
          width={28}
          height={16}
        />

        <div className={`${prefix}-content`}>
          {typeof content === 'string' || typeof content === 'number' ? (
            <Text text={content} className={`${prefix}-text`} />
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
}
