import React, { useState } from 'react';
import classNames from 'classnames';
import { Popover } from 'antd';

export default function LayerToolWrap(props) {
  const { content, children } = props;
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      placement="rightTop"
      trigger="click"
      arrow
      content={children}
      onOpenChange={setOpen}
      overlayClassName="se-map-layer-popover"
      styles={{
        root: {
          filter: 'none',
          boxShadow: 'none',
        },
        container: {
          padding: 0,
          background: 'transparent',
          boxShadow: 'none',
        },
        content: {
          padding: 0,
        },
      }}
    >
      <div
        className={classNames('ol-map-tools-item-wrap', {
          'ol-map-tools-active-wrap': open,
        })}
      >
        {content}
      </div>
    </Popover>
  );
}
