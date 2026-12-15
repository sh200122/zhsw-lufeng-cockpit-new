import React from 'react';
import classNames from 'classnames';
import TweenOne from 'rc-tween-one';
import Children from 'rc-tween-one/lib/plugin/ChildrenPlugin';
import { useEffect, useState } from 'react';
TweenOne.plugins.push(Children);
import './style';

export default function (props) {
  const { value, formatMoney = false, duration = 1000, style, ...otherProps } = props;  const [notNum, setNotNum] = useState(false);
  const [animation, setAnimation] = useState();

  function play(value) {
    let floatLength = String(value).split('.')?.[1]?.length || 0;
    setAnimation({
      Children: {
        value: typeof value === 'number' ? value : null,
        floatLength,
        formatMoney,
      },
      duration: duration,
    });
  }

  useEffect(() => {
    if (!isNaN(value)) {
      play(Math.abs(value));
    } else {
      setNotNum(true);
    }
  }, [value]);

  if (notNum) {
    return value;
  }
  return (
    <div className={classNames('numberFilp')} style={style} {...otherProps}>      <TweenOne animation={animation}>0</TweenOne>
    </div>
  );
}
