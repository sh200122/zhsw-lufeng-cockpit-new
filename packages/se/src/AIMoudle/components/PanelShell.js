import React from 'react';
import classNames from 'classnames';
import { Image } from '@vtx/ui';
import closeIcon from '../assets/closeIcon.svg';
import RobotMascot from './RobotMascot';
import './PanelShell.less';

const prefix = 'se-ai-moudle-panel';

export default function PanelShell(props) {
  const {
    children,
    className,
    bodyClassName,
    footer,
    showClose,
    showRobot = true,
    onClose,
    closeIconSrc,
    style,
    ...otherProps
  } = props;

  return (
    <div
      className={classNames(
        prefix,
        showRobot && `${prefix}--with-robot`,
        className,
      )}
      style={style}
      {...otherProps}
    >
      {showRobot ? <RobotMascot /> : null}
      <div className={classNames(`${prefix}-body`, bodyClassName)}>
        {showClose ? (
          <button
            type="button"
            className={`${prefix}-close`}
            onClick={onClose}
            aria-label="关闭"
          >
            <Image
              src={closeIconSrc || closeIcon}
              wrapperClassName={`${prefix}-close-icon`}
              width={24}
              height={24}
              alt=""
            />
          </button>
        ) : null}
        {children}
      </div>
      {footer != null ? <div className={`${prefix}-footer`}>{footer}</div> : null}
    </div>
  );
}
