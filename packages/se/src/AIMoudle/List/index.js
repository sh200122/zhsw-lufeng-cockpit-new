import React, { useMemo } from 'react';
import classNames from 'classnames';
import { MyEmpty } from '@vtx/co';
import PanelShell from '../components/PanelShell';
import PredictionCard from '../components/PredictionCard';
import './index.less';

const prefix = 'se-ai-moudle-list';

export default function AIMoudleList(props) {
  const {
    title = 'Hi, 我是你的爆管数字Ai助手',
    items = [],
    loading = false,
    activeId,
    showRobot = true,
    className,
    onClose,
    onItemClick,
    ...otherProps
  } = props;

  const resolvedItems = useMemo(
    () =>
      (Array.isArray(items) ? items : []).map((item, index) => ({
        ...item,
        active: activeId != null ? item.id === activeId : Boolean(item.active),
      })),
    [activeId, items],
  );

  return (
    <PanelShell
      className={classNames(prefix, className)}
      showClose
      showRobot={showRobot}
      onClose={onClose}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        <h3 className={`${prefix}-title`}>{title}</h3>
      </div>

      <div className={`${prefix}-list`}>
        {loading ? (
          <MyEmpty text="加载中..." className={`${prefix}-empty`} />
        ) : resolvedItems.length > 0 ? (
          resolvedItems.map((item) => (
            <PredictionCard
              key={item.id}
              level={item.level}
              title={item.title}
              statusLabel={item.statusLabel}
              occurTime={item.occurTime}
              target={item.target}
              active={item.active}
              className={`${prefix}-item`}
              onClick={onItemClick ? () => onItemClick(item) : undefined}
            />
          ))
        ) : (
          <MyEmpty text="暂无爆管预测数据" className={`${prefix}-empty`} />
        )}
      </div>
    </PanelShell>
  );
}
