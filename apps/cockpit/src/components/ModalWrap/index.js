import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import classNames from 'classnames';
import { CloseOutlined } from '@ant-design/icons';
import './index.less';

export const Wrap = forwardRef((props, ref) => {
  const { children, containerStyle = {}, className, style = {} } = props;
  const domRef = useRef(null);

  useImperativeHandle(ref, () => ({
    dom: domRef.current,
  }));

  return (
    <div
      className={classNames('containerModal1', className)}
      style={{ ...style, ...containerStyle }}
      ref={domRef}
    >
      {children}
    </div>
  );
});

const ModalWrap = forwardRef((props, ref) => {
  const {
    width,
    height,
    title,
    children,
    containerStyle,
    contentStyle,
    className,
    onClose,
    clickOverlay = true,
    overlayModalStyle = {},
    lineStyle = {},
  } = props;

  const domRef = useRef(null);

  useImperativeHandle(ref, () => ({
    dom: domRef.current?.dom,
  }));

  return (
    <>
      <Wrap
        ref={domRef}
        containerStyle={{
          position: 'absolute',
          top: 70,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          boxShadow: 'inset 0 0 12px 0 #3facff',
          borderRadius: 10,
          ...containerStyle,
          width,
          height,
        }}
        className={className}
      >
        {title ? (
          <div className="pointTitle">
            {title}
            <CloseOutlined onClick={onClose} />
          </div>
        ) : null}

        <div
          className={classNames('container1-line')}
          style={{
            width: '70%',
            ...lineStyle,
          }}
        />

        <div
          className={classNames('container1-content')}
          style={{
            ...contentStyle,
            background: 'rgba(21, 41, 66, 0.6)',
          }}
        >
          {children}
        </div>
      </Wrap>
      <div
        className={classNames('container1-overlayModal')}
        style={{ ...overlayModalStyle }}
        onClick={clickOverlay && onClose}
      />
    </>
  );
});

export default ModalWrap;
