import React, { useState, useEffect, useRef } from 'react';
import dayjs from 'dayjs';
import classNames from 'classnames';
import { Image } from '@vtx/ui';
import dateIcon from '../assets/date.png';
import './index.less';

const WEEK_LABELS = [
  '星期日',
  '星期一',
  '星期二',
  '星期三',
  '星期四',
  '星期五',
  '星期六',
];

function getDateWeekTime(day) {
  const current = dayjs(day);
  return {
    date: current.format('YYYY-MM-DD'),
    week: WEEK_LABELS[current.day()],
    time: current.format('HH:mm:ss'),
  };
}

const prefix = 'co-date-week-time';

const DateWeekTime = (props) => {
  const { style } = props;
  const [val, setVal] = useState(() => getDateWeekTime());
  const timeRef = useRef();

  useEffect(() => {
    timeRef.current = window.setInterval(() => {
      setVal(getDateWeekTime());
    }, 1000);

    return () => {
      window.clearInterval(timeRef.current);
    };
  }, []);

  const { date, week, time } = val;

  return (
    <div className={classNames(prefix)} style={style}>
      <div className={`${prefix}-week-group`}>
        <Image
          src={dateIcon}
          alt=""
          wrapperClassName={`${prefix}-icon`}
          width={16}
          height={16}
        />
        <div className={`${prefix}-week`}>{week}</div>
      </div>
      <div className={`${prefix}-date`}>{date}</div>
      <div className={`${prefix}-time`}>{time}</div>
    </div>
  );
};

export default DateWeekTime;
