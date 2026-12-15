import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import closeIcon from './assets/closeIcon.svg';
import './index.less';

const prefix = 'co-marketing-model';

export default function MarketingModel(props) {
  const {
    title,
    extra,
    closable = false,
    onClose,
    closeIconSrc,
    panelBgSrc,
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
  const usePanelBgImage = panelBgSrc != null && panelBgSrc !== false;

  return (
    <div
      className={classNames(
        prefix,
        !usePanelBgImage && `${prefix}--border-frame`,
        className,
      )}
      style={style}
      {...otherProps}
    >
      {usePanelBgImage ? (
        <Image
          src={panelBgSrc}
          alt=""
          wrapperClassName={`${prefix}-panel-bg`}
          width={1442}
          height={630}
        />
      ) : null}
      <div className={`${prefix}-content`}>
        {hasHeader && (
          <div className={classNames(`${prefix}-header`, headerClassName)}>
            {title != null && title !== '' && (
              <Text text={title} className={`${prefix}-title`} />
            )}
            <div className={`${prefix}-header-right`}>
              {extra != null && extra !== false && (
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
