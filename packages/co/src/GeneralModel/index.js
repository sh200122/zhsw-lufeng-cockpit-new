import React from 'react';
import classNames from 'classnames';
import { Icon, Image, Text } from '@vtx/ui';
import topBg from './assets/topBg.png';
import titleBg from './assets/titleBg.png';
import leftWave1 from './assets/leftWave1.png';
import leftWave2 from './assets/leftWave2.png';
import bottomBg from './assets/bottomBg.png';
import closeIcon from './assets/closeIcon.svg';
import './index.less';

const prefix = 'co-general-model';

export default function GeneralModel(props) {
  const {
    title,
    icon = 'containerIcon',
    iconSrc,
    iconDom,
    extra,
    closable = false,
    onClose,
    closeIconSrc,
    topBgSrc,
    titleBgSrc,
    titleBgWidth = 1341,
    leftWave1Src,
    leftWave2Src,
    bottomBgSrc,
    showHeader,
    children,
    className,
    headerClassName,
    bodyClassName,
    style,
    ...otherProps
  } = props;

  const hasHeader = showHeader ?? (title != null && title !== '');
  const showClose = closable || onClose;

  const renderIcon = () => {
    if (iconDom) {
      return iconDom;
    }
    if (iconSrc) {
      return (
        <Icon
          src={iconSrc}
          width={48}
          height={48}
          className={`${prefix}-icon`}
        />
      );
    }
    if (icon) {
      return (
        <Icon icon={icon} width={48} height={48} className={`${prefix}-icon`} />
      );
    }
    return null;
  };

  const iconNode = renderIcon();

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-content`}>
        {hasHeader && (
          <div className={classNames(`${prefix}-header`, headerClassName)}>
            <Image
              src={titleBgSrc || titleBg}
              wrapperClassName={`${prefix}-title-bg`}
              width={titleBgWidth}
              height={32}
              alt=""
            />
            <Image
              src={leftWave2Src || leftWave2}
              wrapperClassName={`${prefix}-left-wave2`}
              width={108}
              height={36}
              alt=""
            />
            <Image
              src={leftWave1Src || leftWave1}
              wrapperClassName={`${prefix}-left-wave1`}
              width={167}
              height={20}
              alt=""
            />
            <Image
              src={bottomBgSrc || bottomBg}
              wrapperClassName={`${prefix}-bottom-bg`}
              width={170}
              height={1}
              alt=""
            />
            <Image
              src={topBgSrc || topBg}
              wrapperClassName={`${prefix}-top-line`}
              width={170}
              height={1}
              alt=""
            />
            <div className={`${prefix}-header-main`}>
              <div className={`${prefix}-icon-wrap`}>
                {iconNode}
              </div>
              {title != null && title !== '' && (
                <Text text={title} className={`${prefix}-title`} />
              )}
            </div>
            {(extra != null && extra !== false) && (
              <div className={`${prefix}-extra`}>{extra}</div>
            )}
            {showClose && (
              <button
                type="button"
                className={`${prefix}-close`}
                onClick={onClose}
                aria-label="关闭"
              >
                <Image
                  src={closeIconSrc || closeIcon}
                  wrapperClassName={`${prefix}-close-icon`}
                  width={16}
                  height={16}
                  alt=""
                />
              </button>
            )}
          </div>
        )}
        {children != null && (
          <div className={classNames(`${prefix}-body`, bodyClassName)}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
