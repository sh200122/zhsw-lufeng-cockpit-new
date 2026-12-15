import React from 'react';
import classNames from 'classnames';
import { Tooltip } from 'antd';
import { Image, NumberFlip, Text } from '@vtx/ui';
import dialGridScale from './assets/dialGridScale.svg';
import dialArcTrack from './assets/dialArcTrack.svg';
import dialArcProgress from './assets/dialArcProgress.png';
import dialPointer from './assets/dialPointer.svg';
import helpTip from './assets/helpTip.svg';
import './index.less';

const prefix = 'co-factor-dial';

const DIAL_SIZE = 80;
const DONUT_SIZE = 64.646;
const ARC_START_ANGLE = 225;
const POINTER_BASE_ANGLE = 270;
const ARC_SWEEP_RATIO = 2.7;

function resolvePointerOuterAngle(percent) {
  if (percent <= 0) {
    return 0;
  }

  const targetAngle = ARC_START_ANGLE + percent * ARC_SWEEP_RATIO;
  let outerAngle = targetAngle - POINTER_BASE_ANGLE;

  if (outerAngle < 0) {
    outerAngle += 360;
  }

  return outerAngle;
}

function clampPercent(value) {
  const numeric = Number(value);
  if (Number.isNaN(numeric)) {
    return 0;
  }
  return Math.min(100, Math.max(0, numeric));
}

function resolvePercent(percent, dialValue) {
  if (percent !== undefined && percent !== null && percent !== '') {
    return clampPercent(percent);
  }
  if (dialValue !== undefined && dialValue !== null && dialValue !== '') {
    return clampPercent(dialValue);
  }
  return 0;
}

function renderDialDigits(value) {
  const text =
    value === undefined || value === null
      ? '00'
      : String(value).padStart(2, '0').slice(-2);

  return text.split('').map((char, index) => (
    <div key={`${char}-${index}`} className={`${prefix}-digit`}>
      {/\d/.test(char) ? (
        <NumberFlip value={Number(char)} />
      ) : (
        <span className={`${prefix}-digit-char`}>{char}</span>
      )}
    </div>
  ));
}

export default function FactorDial(props) {
  const {
    label,
    value,
    unit,
    dialValue = 0,
    percent = 0,
    tip,
    showTip = true,
    tipDom,
    helpTipSrc,
    gridScaleSrc,
    arcTrackSrc,
    arcProgressSrc,
    pointerSrc,
    className,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const resolvedPercent = resolvePercent(percent, dialValue);
  const pointerOuterAngle = resolvePointerOuterAngle(resolvedPercent);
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

  const renderLabel = () => {
    if (typeof label === 'string' || typeof label === 'number') {
      return (
        <Text
          text={label}
          className={`${prefix}-label`}
          style={labelStyle}
        />
      );
    }

    return (
      <div className={`${prefix}-label`} style={labelStyle}>
        {label}
      </div>
    );
  };

  return (
    <div
      className={classNames(prefix, className)}
      style={{
        ...style,
        '--dial-percent': resolvedPercent,
        '--pointer-outer-angle': `${pointerOuterAngle}deg`,
      }}
      {...otherProps}
    >
      <div className={`${prefix}-dial`}>
        <Image
          src={gridScaleSrc || dialGridScale}
          wrapperClassName={`${prefix}-grid-scale`}
          width={DIAL_SIZE}
          height={DIAL_SIZE}
          alt=""
        />
        <div className={`${prefix}-donut`}>
          <Image
            src={arcTrackSrc || dialArcTrack}
            wrapperClassName={`${prefix}-arc-track`}
            width={DONUT_SIZE}
            height={DONUT_SIZE * 0.778}
            alt=""
          />
          <Image
            src={arcProgressSrc || dialArcProgress}
            wrapperClassName={`${prefix}-arc-progress`}
            width={DONUT_SIZE}
            height={DONUT_SIZE * 0.778}
            alt=""
          />
          <div className={`${prefix}-pointer-pivot`}>
            <div className={`${prefix}-pointer-rotate`}>
              <div className={`${prefix}-pointer-inner`}>
                <Image
                  src={pointerSrc || dialPointer}
                  wrapperClassName={`${prefix}-pointer-img`}
                  width={3.33}
                  height={20}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
        <div className={`${prefix}-digits`}>{renderDialDigits(dialValue)}</div>
      </div>
      <div className={`${prefix}-content`}>
        {(hasLabel || helpTipNode) && (
          <div className={`${prefix}-label-row`}>
            {hasLabel && renderLabel()}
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
