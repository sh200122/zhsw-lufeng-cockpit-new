import React from 'react';
import classNames from 'classnames';
import { Text } from '@vtx/ui';
import './index.less';

const prefix = 'co-marketing-container';

function isPresent(value) {
  return value != null && value !== '';
}

export default function MarketingContainer(props) {
  const {
    title,
    subTitle,
    titleType = 'default',
    extra,
    width,
    height,
    showHeader,
    children,
    className,
    headerClassName,
    titleClassName,
    subTitleClassName,
    bodyClassName,
    style,
    ...otherProps
  } = props;

  const isSpecialTitle =
    titleType === 'special' || (titleType === 'default' && isPresent(subTitle));

  const hasHeader =
    showHeader ??
    (isPresent(title) || isPresent(subTitle) || (extra != null && extra !== false));

  const containerStyle = {
    ...(width != null ? { width } : null),
    ...(height != null ? { height } : null),
    ...style,
  };

  const renderTitle = () => {
    if (!isPresent(title)) {
      return null;
    }

    if (isSpecialTitle) {
      return (
        <Text
          text={title}
          className={classNames(`${prefix}-title-special`, titleClassName)}
        />
      );
    }

    return (
      <Text
        text={title}
        className={classNames(`${prefix}-title`, titleClassName)}
      />
    );
  };

  const renderSubTitle = () => {
    if (!isSpecialTitle || !isPresent(subTitle)) {
      return null;
    }

    return (
      <Text
        text={subTitle}
        className={classNames(`${prefix}-subtitle`, subTitleClassName)}
      />
    );
  };

  return (
    <div
      className={classNames(prefix, className)}
      style={containerStyle}
      {...otherProps}
    >
      {hasHeader && (
        <div
          className={classNames(
            `${prefix}-header`,
            isSpecialTitle && `${prefix}-header-special`,
            headerClassName,
          )}
        >
          {(isPresent(title) || isPresent(subTitle)) && (
            <div className={`${prefix}-title-wrap`}>
              {renderTitle()}
              {renderSubTitle()}
            </div>
          )}
          {extra != null && extra !== false && (
            <div className={`${prefix}-extra`}>{extra}</div>
          )}
        </div>
      )}
      {children != null && (
        <div className={classNames(`${prefix}-body`, bodyClassName)}>
          {children}
        </div>
      )}
    </div>
  );
}
