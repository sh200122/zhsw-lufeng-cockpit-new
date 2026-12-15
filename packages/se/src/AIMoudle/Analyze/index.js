import React from 'react';
import classNames from 'classnames';
import { CheckOutlined } from '@ant-design/icons';
import { Image } from '@vtx/ui';
import { MyEmpty } from '@vtx/co';
import PanelShell from '../components/PanelShell';
import FooterActions from '../components/FooterActions';
import titleIcon from '../assets/titleIcon.svg';
import { DEFAULT_ANALYZE_VALVES } from '../constants';
import './index.less';

const prefix = 'se-ai-moudle-analyze';

function ValveCard(props) {
  const {
    index,
    name,
    diameter,
    road,
    selected = false,
    onToggle,
    className,
  } = props;

  return (
    <div
      className={classNames(
        `${prefix}-valve`,
        selected && `${prefix}-valve-selected`,
        className,
      )}
      onClick={onToggle}
      role={onToggle ? 'button' : undefined}
    >
      <div className={`${prefix}-valve-head`}>
        <div className={`${prefix}-valve-title`}>
          <span>{index}.</span>
          <span>{name}</span>
        </div>
        <div className={`${prefix}-valve-diameter`}>口径：{diameter}</div>
      </div>
      <div className={`${prefix}-valve-road`}>
        <span className={`${prefix}-valve-road-label`}>所在道路：</span>
        <span>{road}</span>
      </div>
      {selected ? (
        <span className={`${prefix}-valve-check`} aria-hidden>
          <CheckOutlined />
        </span>
      ) : null}
    </div>
  );
}

export default function AIMoudleAnalyze(props) {
  const {
    title = '爆管分析',
    sectionTitle = '需要关闭阀门',
    expandSectionTitle = '需要扩大关闭的阀门',
    valves = DEFAULT_ANALYZE_VALVES,
    expandValves = [],
    loading = false,
    expandLoading = false,
    footerActions = [
      { key: 'back', label: '返回上一步' },
      { key: 'expand', label: '扩大管阀', primary: true },
    ],
    className,
    onBack,
    onExpand,
    onValveToggle,
    onExpandValveClick,
    ...otherProps
  } = props;

  const actions = footerActions.map((item) => ({
    ...item,
    disabled: item.disabled ?? (item.key === 'expand' ? !valves.some((valve) => valve.selected) : false),
    onClick:
      item.onClick ||
      (item.key === 'back' ? onBack : item.key === 'expand' ? onExpand : undefined),
  }));

  return (
    <PanelShell
      className={classNames(`${prefix}-panel`, className)}
      showRobot={false}
      footer={<FooterActions items={actions} />}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        <Image
          src={titleIcon}
          wrapperClassName={`${prefix}-title-icon`}
          width={31}
          height={24}
          alt=""
        />
        <h3 className={`${prefix}-title`}>{title}</h3>
      </div>

      <div className={`${prefix}-section-title`}>
        <span>{sectionTitle}</span>
      </div>

      <div className={`${prefix}-list`}>
        {loading ? (
          <MyEmpty text="加载中..." className={`${prefix}-empty`} />
        ) : valves.length ? (
          valves.map((valve) => (
            <ValveCard
              key={valve.id}
              index={valve.index}
              name={valve.name}
              diameter={valve.diameter}
              road={valve.road}
              selected={valve.selected}
              onToggle={
                onValveToggle ? () => onValveToggle(valve) : undefined
              }
            />
          ))
        ) : (
          <MyEmpty text="暂无需要关闭的阀门" className={`${prefix}-empty`} />
        )}
      </div>

      {expandValves.length ? (
        <>
          <div className={`${prefix}-section-title`}>
            <span>{expandSectionTitle}</span>
          </div>
          <div className={`${prefix}-list`}>
            {expandLoading ? (
              <MyEmpty text="加载中..." className={`${prefix}-empty`} />
            ) : (
              expandValves.map((valve) => (
                <ValveCard
                  key={`expand-${valve.id}`}
                  index={valve.index}
                  name={valve.name}
                  diameter={valve.diameter}
                  road={valve.road}
                  selected={false}
                  onToggle={
                    onExpandValveClick ? () => onExpandValveClick(valve) : undefined
                  }
                />
              ))
            )}
          </div>
        </>
      ) : null}
    </PanelShell>
  );
}
