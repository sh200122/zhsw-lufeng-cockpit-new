import React, { forwardRef, useEffect, useState } from 'react';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-image';

const Image = forwardRef((props, ref) => {
  const {
    src,
    alt = '',
    width,
    height,
    className,
    style,
    wrapperClassName,
    wrapperStyle,
    fallback,
    placeholder,
    onError,
    onLoad,
    ...restProps
  } = props;

  const [status, setStatus] = useState(placeholder ? 'loading' : 'normal');

  useEffect(() => {
    setStatus(placeholder ? 'loading' : 'normal');
  }, [src, placeholder]);

  const imgStyle = {
    ...style,
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
  };

  const handleLoad = (event) => {
    setStatus('normal');
    onLoad?.(event);
  };

  const handleError = (event) => {
    setStatus('error');
    onError?.(event);
  };

  const renderFallback = () => {
    if (!fallback) {
      return null;
    }

    if (typeof fallback === 'string') {
      return (
        <img
          className={classNames(`${prefixCls}-img`, `${prefixCls}-img-fallback`, className)}
          src={fallback}
          alt={alt}
          style={imgStyle}
        />
      );
    }

    return fallback;
  };

  return (
    <div
      className={classNames(prefixCls, wrapperClassName, {
        [`${prefixCls}-error`]: status === 'error',
      })}
      style={wrapperStyle}
    >
      {status === 'loading' && placeholder ? (
        <div className={`${prefixCls}-placeholder`}>{placeholder}</div>
      ) : null}
      {status === 'error' ? (
        renderFallback()
      ) : (
        <img
          ref={ref}
          className={classNames(`${prefixCls}-img`, className, {
            [`${prefixCls}-img-hidden`]: status === 'loading' && placeholder,
          })}
          src={src}
          alt={alt}
          style={imgStyle}
          onLoad={handleLoad}
          onError={handleError}
          {...restProps}
        />
      )}
    </div>
  );
});

Image.displayName = 'Image';

export default Image;
