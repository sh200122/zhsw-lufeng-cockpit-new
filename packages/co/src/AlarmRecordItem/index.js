import React from 'react';
import classNames from 'classnames';
import { ConfigProvider, Popconfirm } from 'antd';
import { Button, Image, Text } from '@vtx/ui';
import blueHeaderBg from './assets/blueHeaderBg.png';
import blueHeaderTitleLeftBg1 from './assets/blueHeaderTitleLeftBg1.png';
import blueHeaderTitleLeftBg2 from './assets/blueHeaderTitleLeftBg2.png';
import redHeaderBg from './assets/redHeaderBg.png';
import redHeaderTitleLeftBg1 from './assets/redHeaderTitleLeftBg1.png';
import redHeaderTitleLeftBg2 from './assets/redHeaderTitleLeftBg2.png';
import yellowHeaderBg from './assets/yellowHeaderBg.png';
import yellowHeaderTitleLeftBg1 from './assets/yellowHeaderTitleLeftBg1.png';
import yellowHeaderTitleLeftBg2 from './assets/yellowHeaderTitleLeftBg2.png';
import './index.less';

const prefix = 'co-alarm-record-item';
const popconfirmPrefix = `${prefix}-popconfirm`;

const POPCONFIRM_CLASS_NAMES = {
  root: popconfirmPrefix,
  arrow: `${popconfirmPrefix}-arrow`,
};

const POPCONFIRM_ARROW_COLOR = 'rgba(8, 88, 117, 0.95)';
const POPCONFIRM_FONT_FAMILY =
  "'ShiShangZhongHeiJianTi', 'PingFang SC', 'Microsoft YaHei', sans-serif";

const POPCONFIRM_STYLES = {
  root: {
    '--ant-tooltip-arrow-background-color': POPCONFIRM_ARROW_COLOR,
    fontFamily: POPCONFIRM_FONT_FAMILY,
  },
  arrow: {
    '--ant-tooltip-arrow-background-color': POPCONFIRM_ARROW_COLOR,
  },
  container: {
    backdropFilter: 'blur(10px)',
    background:
      'linear-gradient(186deg, rgb(2, 32, 70) 0%, rgba(1, 75, 102, 0.63) 100%)',
    boxShadow: 'inset 0 0 4px 0 rgba(105, 212, 255, 0.5)',
    borderRadius: 10,
    padding: '8px 10px 6px',
    minWidth: 160,
    fontFamily: POPCONFIRM_FONT_FAMILY,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    lineHeight: '18px',
    fontWeight: 400,
    fontFamily: POPCONFIRM_FONT_FAMILY,
  },
  icon: {
    color: '#FFB84A',
  },
};

const POPCONFIRM_PROVIDER_THEME = {
  token: {
    fontFamily: POPCONFIRM_FONT_FAMILY,
  },
  components: {
    Popover: {
      colorBgElevated: POPCONFIRM_ARROW_COLOR,
    },
    Button: {
      fontFamily: POPCONFIRM_FONT_FAMILY,
    },
  },
};

const POPCONFIRM_OK_BUTTON_PROPS = {
  size: 'small',
  className: `${popconfirmPrefix}-ok`,
  styles: {
    root: {
      background: '#3783d5',
      borderColor: '#3783d5',
      color: '#fff',
      fontSize: 12,
      height: 24,
      paddingInline: 10,
      boxShadow: 'none',
      fontFamily: POPCONFIRM_FONT_FAMILY,
    },
  },
};

const POPCONFIRM_CANCEL_BUTTON_PROPS = {
  size: 'small',
  className: `${popconfirmPrefix}-cancel`,
  styles: {
    root: {
      background: 'transparent',
      borderColor: 'rgba(105, 212, 255, 0.5)',
      color: '#fff',
      fontSize: 12,
      height: 24,
      paddingInline: 10,
      boxShadow: 'none',
      fontFamily: POPCONFIRM_FONT_FAMILY,
    },
  },
};

const THEME_MAP = {
  red: 'red',
  orange: 'yellow',
  yellow: 'yellow',
  blue: 'blue',
  flow: 'blue',
  water: 'red',
};

const THEME_ASSETS = {
  red: {
    headerBg: redHeaderBg,
    badgeBg1: redHeaderTitleLeftBg1,
    badgeBg2: redHeaderTitleLeftBg2,
  },
  yellow: {
    headerBg: yellowHeaderBg,
    badgeBg1: yellowHeaderTitleLeftBg1,
    badgeBg2: yellowHeaderTitleLeftBg2,
  },
  blue: {
    headerBg: blueHeaderBg,
    badgeBg1: blueHeaderTitleLeftBg1,
    badgeBg2: blueHeaderTitleLeftBg2,
  },
};

export default function AlarmRecordItem(props) {
  const {
    type,
    typeLabel,
    monitorPoint,
    message,
    theme = 'blue',
    actions = [],
    onAction,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedTheme = THEME_MAP[theme] || theme;
  const assets = THEME_ASSETS[resolvedTheme] || THEME_ASSETS.blue;
  const badgeLabel = typeLabel || type;
  const hasActions = actions.length > 0;

  return (
    <div
      className={classNames(
        prefix,
        `${prefix}-${resolvedTheme}`,
        { [`${prefix}-with-actions`]: hasActions },
        className,
      )}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        <Image
          src={assets.headerBg}
          wrapperClassName={`${prefix}-header-bg`}
          width={389}
          height={28}
          alt=""
        />
        <div className={`${prefix}-badge`}>
          <Image
            src={assets.badgeBg1}
            wrapperClassName={`${prefix}-badge-bg1`}
            width={88}
            height={28}
            alt=""
          />
          <Image
            src={assets.badgeBg2}
            wrapperClassName={`${prefix}-badge-bg2`}
            width={54}
            height={28}
            alt=""
          />
          {badgeLabel != null && badgeLabel !== '' && (
            <Text text={badgeLabel} className={`${prefix}-badge-text`} />
          )}
        </div>
        {monitorPoint != null && monitorPoint !== '' && (
          <Text text={monitorPoint} className={`${prefix}-monitor`} />
        )}
      </div>
      {message != null && message !== '' && (
        <Text text={message} className={`${prefix}-message`} />
      )}
      {hasActions && (
        <>
          <div className={`${prefix}-actions-bg`} aria-hidden />
          <div className={`${prefix}-actions`}>
            {actions.map((action) => {
              const actionKey = action.key || action.label;
              const button = (
                <Button
                  label={action.label}
                  onClick={action.confirm ? undefined : () => onAction?.(action)}
                />
              );

              if (action.confirm) {
                return (
                  <ConfigProvider theme={POPCONFIRM_PROVIDER_THEME}>
                    <Popconfirm
                      key={actionKey}
                      placement="topRight"
                      title={action.confirm}
                      classNames={POPCONFIRM_CLASS_NAMES}
                      styles={POPCONFIRM_STYLES}
                      onConfirm={() => onAction?.(action)}
                      okText="确认"
                      cancelText="取消"
                      okButtonProps={POPCONFIRM_OK_BUTTON_PROPS}
                      cancelButtonProps={POPCONFIRM_CANCEL_BUTTON_PROPS}
                    >
                      {button}
                    </Popconfirm>
                  </ConfigProvider>
                );
              }

              return React.cloneElement(button, { key: actionKey });
            })}
          </div>
        </>
      )}
    </div>
  );
}
