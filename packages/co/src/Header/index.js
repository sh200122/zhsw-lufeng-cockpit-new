import React from 'react';
import Location from './Location';
import Weather from './Weather';
import classNames from 'classnames';
import DateWeekTime from './DateWeekTime';
import { Image } from '@vtx/ui';
import pageHeader from './assets/headerBackground.png';
import bgAction from './assets/bgAction.png';
import titleImage from './assets/title.png';
import './index.less';

const prefix = 'co-header';
const Header = (props) => {
  const { className, style, ...otherProps } = props;
  return (
    <div
      className={classNames(prefix, className)}
      style={{
        backgroundImage: `url(${pageHeader})`,
        ...style,
      }}
      {...otherProps}
    >
      <Image src={bgAction} alt="" wrapperClassName={`${prefix}-bg-action`} />
      <Image
        src={titleImage}
        alt=""
        wrapperClassName={`${prefix}-title`}
        width={334}
        height={44}
      />
      <div className={classNames(`${prefix}-left`)}>
        <Location />
        <Weather />
      </div>
      <div className={classNames(`${prefix}-right`)}>
        <DateWeekTime />
      </div>
    </div>
  );
};

export default Header;
