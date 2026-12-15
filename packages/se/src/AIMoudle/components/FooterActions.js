import React from 'react';
import classNames from 'classnames';
import './FooterActions.less';

const prefix = 'se-ai-moudle-footer-actions';

export default function FooterActions(props) {
  const { items = [], className } = props;

  if (!items.length) {
    return null;
  }

  return (
    <div className={classNames(prefix, className)}>
      {items.map((item) => (
        <button
          key={item.key || item.label}
          type="button"
          disabled={item.disabled}
          className={classNames(
            `${prefix}-btn`,
            item.primary ? `${prefix}-btn-primary` : `${prefix}-btn-secondary`,
            item.disabled && `${prefix}-btn-disabled`,
          )}
          onClick={item.onClick}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
