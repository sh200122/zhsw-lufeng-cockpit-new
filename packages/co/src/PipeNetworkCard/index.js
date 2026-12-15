import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import cardBg from './assets/cardBg.svg';
import {
  isLevelVariant,
  normalizeItems,
  normalizeLevelItems,
  resolveBadgeTheme,
  resolveCardBgSrc,
  resolvePipelineTitle,
} from './logic';
import './index.less';

const prefix = 'co-pipe-network-card';

function InfoRow(props) {
  const { item } = props;

  return (
    <div className={`${prefix}-row`}>
      <span className={`${prefix}-label`}>
        <span className={`${prefix}-label-text`}>{item.label}</span>
        <span className={`${prefix}-label-colon`}>：</span>
      </span>
      {item.value != null && item.value !== '' ? (
        <Text
          text={item.value}
          className={classNames(`${prefix}-value`, {
            [`${prefix}-value-code`]: item.valueType === 'code',
            [`${prefix}-value-time`]: item.valueType === 'time',
          })}
        />
      ) : null}
    </div>
  );
}

function StatusBadge(props) {
  const { badgeTheme, statusLabel, dotSrc } = props;
  const { key, config, withDot } = badgeTheme;
  const badgeLabel = statusLabel ?? config.statusLabel;

  if (!badgeLabel) {
    return null;
  }

  return (
    <div
      className={classNames(
        `${prefix}-status`,
        `${prefix}-status-${key}`,
        { [`${prefix}-status-with-dot`]: withDot },
      )}
      style={{
        color: config.color,
        background: config.bgGradient,
        '--co-pipe-network-card-status-border': config.borderGradient,
      }}
    >
      {withDot ? (
        <Image
          src={dotSrc || config.dotSrc}
          alt=""
          wrapperClassName={`${prefix}-status-dot`}
          width={6}
          height={6}
        />
      ) : null}
      <Text text={badgeLabel} className={`${prefix}-status-text`} />
    </div>
  );
}

function DefaultBody(props) {
  const { items } = props;

  return (
    <div className={`${prefix}-body`}>
      {items.map((item, index) => (
        <InfoRow key={item.key || item.label || index} item={item} />
      ))}
    </div>
  );
}

function LevelBody(props) {
  const { items } = props;
  const [codeItem, timeItem, ...restItems] = items;
  const splitItems = [codeItem, timeItem].filter(Boolean);

  return (
    <div className={`${prefix}-body ${prefix}-body-level`}>
      {splitItems.length ? (
        <div className={`${prefix}-level-row ${prefix}-level-row-split`}>
          {splitItems.map((item, index) => (
            <InfoRow key={item.key || item.label || index} item={item} />
          ))}
        </div>
      ) : null}
      {restItems.map((item, index) => (
        <InfoRow key={item.key || item.label || index} item={item} />
      ))}
    </div>
  );
}

function PipelineTitle(props) {
  const { pipelineTitle } = props;

  if (pipelineTitle.prefix == null) {
    return pipelineTitle.name ? (
      <Text text={pipelineTitle.name} className={`${prefix}-pipeline-title`} />
    ) : null;
  }

  return (
    <div className={`${prefix}-pipeline-title`}>
      <span className={`${prefix}-pipeline-prefix`}>{pipelineTitle.prefix}</span>
      <span className={`${prefix}-pipeline-name`}>{pipelineTitle.name}</span>
    </div>
  );
}

export default function PipeNetworkCard(props) {
  const {
    time,
    title,
    datetime,
    theme = 'incomplete',
    variant,
    level,
    statusLabel,
    items,
    category,
    description,
    alarmCode,
    code,
    alarmTime,
    location,
    alarmLocation,
    pipelineTitle,
    pipelinePrefix,
    pipelineName,
    name,
    dotSrc,
    cardBgSrc,
    className,
    style,
    ...otherProps
  } = props;

  const levelMode = isLevelVariant(props);
  const badgeTheme = resolveBadgeTheme(props);
  const resolvedCardBg =
    resolveCardBgSrc(props, badgeTheme) || cardBg;
  const resolvedItems = levelMode
    ? normalizeLevelItems({
        items,
        alarmCode,
        code,
        alarmTime,
        time,
        datetime,
        location,
        alarmLocation,
      })
    : normalizeItems({ items, category, description });
  const pipelineTitleContent = levelMode
    ? resolvePipelineTitle({
        pipelineTitle,
        title,
        pipelinePrefix,
        pipelineName,
        name,
      })
    : null;
  const displayTime = levelMode ? null : time ?? title ?? datetime;

  return (
    <div
      className={classNames(
        prefix,
        `${prefix}-${badgeTheme.key}`,
        { [`${prefix}-level`]: levelMode },
        className,
      )}
      style={style}
      {...otherProps}
    >
      <Image
        src={resolvedCardBg}
        alt=""
        wrapperClassName={`${prefix}-card-bg`}
        width={400}
        height={96}
      />

      <span className={`${prefix}-corner ${prefix}-corner-tl-h`} aria-hidden />
      <span className={`${prefix}-corner ${prefix}-corner-tl-v`} aria-hidden />
      <span className={`${prefix}-corner ${prefix}-corner-br-h`} aria-hidden />
      <span className={`${prefix}-corner ${prefix}-corner-br-v`} aria-hidden />
      <span className={`${prefix}-header-glow`} aria-hidden />

      <StatusBadge
        badgeTheme={badgeTheme}
        statusLabel={statusLabel}
        dotSrc={dotSrc}
      />

      {levelMode ? (
        <PipelineTitle pipelineTitle={pipelineTitleContent} />
      ) : displayTime != null && displayTime !== '' ? (
        <Text text={displayTime} className={`${prefix}-time`} />
      ) : null}

      {levelMode ? (
        <LevelBody items={resolvedItems} />
      ) : (
        <DefaultBody items={resolvedItems} />
      )}
    </div>
  );
}
