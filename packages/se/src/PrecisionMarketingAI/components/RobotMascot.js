import React from 'react';
import classNames from 'classnames';
import { Image } from '@vtx/ui';
import entityRobotImg from '../assets/entityRobot.png';
import robotImg from '../assets/robot.png';
import './RobotMascot.less';

const prefix = 'se-precision-marketing-ai-robot';

const ROBOT_SRC = {
  launcher: entityRobotImg,
  panel: robotImg,
};

const ROBOT_SIZE = {
  launcher: { width: 77, height: 100 },
  panel: { width: 100, height: 100 },
};

export default function RobotMascot(props) {
  const {
    className,
    variant = 'panel',
    clickable = false,
    onClick,
    ...otherProps
  } = props;

  const src = ROBOT_SRC[variant] || robotImg;
  const size = ROBOT_SIZE[variant] || ROBOT_SIZE.panel;

  return (
    <div
      className={classNames(
        prefix,
        variant === 'launcher' && `${prefix}--launcher`,
        clickable && `${prefix}--clickable`,
        className,
      )}
      aria-hidden={!clickable}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onClick={clickable ? onClick : undefined}
      onKeyDown={
        clickable
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onClick?.(event);
              }
            }
          : undefined
      }
      {...otherProps}
    >
      <Image
        src={src}
        width={size.width}
        height={size.height}
        wrapperClassName={`${prefix}-image`}
        alt=""
      />
    </div>
  );
}
