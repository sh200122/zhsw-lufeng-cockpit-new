import React from 'react';
import classNames from 'classnames';
import { Tooltip } from 'antd';
import { Image, NumberFlip, Text } from '@vtx/ui';
import circularSpaceGreen from './assets/circularSpaceGreen.png';
import circularSpaceOrange from './assets/circularSpaceOrange.png';
import helpTip from './assets/helpTip.svg';
import './index.less';

const prefix = 'co-factor-circular-space';

const DECORATION_WIDTH = 176;
const DECORATION_HEIGHT = 84;
const CONTENT_OVERLAP = 104;

const THEME_CONFIG = {
  green: {
    decoration: circularSpaceGreen,
  },
  orange: {
    decoration: circularSpaceOrange,
  },
};

export default function FactorCircularSpace(props) {
  const {
    label,
    value,
    unit,
    theme = 'green',
    tip,
    showTip = true,
    tipDom,
    helpTipSrc,
    circularSpaceSrc,
    className,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const themeConfig = THEME_CONFIG[theme] || THEME_CONFIG.green;
  const hasLabel = label != null && label !== '';

  const renderHelpTip = () => {
    if (!showTip) {
      return null;
    }

    const iconNode = (
      <Image
        src={helpTipSrc || helpTip}
        wrapperClassName={`${prefix}-help-tip`}
        width={16}
        height={16}
        alt=""
      />
    );

    if (tipDom) {
      return tipDom;
    }

    if (tip != null && tip !== '') {
      return (
        <Tooltip title={tip}>
          <span className={`${prefix}-help-tip-wrap`}>{iconNode}</span>
        </Tooltip>
      );
    }

    return iconNode;
  };

  const helpTipNode = renderHelpTip();

  return (
    <div
      className={classNames(prefix, `${prefix}-${theme}`, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={circularSpaceSrc || themeConfig.decoration}
        wrapperClassName={`${prefix}-decoration`}
        width={DECORATION_WIDTH}
        height={DECORATION_HEIGHT}
        alt=""
      />
      <div
        className={`${prefix}-content`}
        style={{ marginLeft: -CONTENT_OVERLAP }}
      >
        {(hasLabel || helpTipNode) && (
          <div className={`${prefix}-label-row`}>
            {hasLabel && (
              <Text
                text={label}
                className={`${prefix}-label`}
                style={labelStyle}
              />
            )}
            {helpTipNode}
          </div>
        )}
        <div className={`${prefix}-value-row`}>
          <div className={`${prefix}-value`}>
            <NumberFlip value={value} />
          </div>
          {unit != null && unit !== '' && (
            <Text text={unit} className={`${prefix}-unit`} style={unitStyle} />
          )}
        </div>
      </div>
    </div>
  );
}
