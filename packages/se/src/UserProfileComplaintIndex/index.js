import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { FactorLevel, InfoCard, MyEmpty } from '@vtx/co';
import { DateRangePicker, Image, Text } from '@vtx/ui';
import {
  COMPLAINT_INDEX_DATE_RANGE,
  COMPLAINT_INDEX_DATE_RANGE_VALUE,
  COMPLAINT_INDEX_DEFAULT_PHONE,
  COMPLAINT_INDEX_LEVEL,
  COMPLAINT_INDEX_MAX_LEVEL,
  COMPLAINT_INDEX_TITLE,
  DEFAULT_COMPLAINT_INDEX_KEYWORDS,
  buildComplaintIndexRequestParams,
  buildComplaintIndexViewModel,
  isComplaintIndexViewModelEmpty,
  normalizeComplaintIndexDateRange,
  normalizeComplaintIndexDateRangeValue,
  normalizeComplaintIndexFactors,
  normalizeComplaintIndexKeywords,
  normalizeComplaintIndexRating,
} from './logic';
import {
  fetchComplaintBehaviorIndex,
  fetchMarketingUserStatistics,
} from '../service/service';
import complaintIcon from './assets/complaintIcon.svg';
import contractBadge from './assets/contractBadge.svg';
import contractIcon from './assets/contractIcon.svg';
import levelIcon from './assets/level.png';
import mainBaseAnimated from './assets/mainBaseAnimated.png';
import mainGlow from './assets/mainGlow.png';
import mainGlowMask from './assets/mainGlowMask.svg';
import mainHead from './assets/mainHead.png';
import mainRingBack from './assets/mainRingBack.svg';
import mainRingFront from './assets/mainRingFront.svg';
import waterBadge from './assets/waterBadge.svg';
import waterIcon from './assets/waterIcon.svg';
import './index.less';

const prefix = 'se-user-profile-complaint-index';
const EMPTY_REQUEST_PARAMS = {};

const DEFAULT_ASSETS = {
  level: levelIcon,
  waterBadge,
  waterIcon,
  complaintIcon,
  contractBadge,
  contractIcon,
  mainBase: mainBaseAnimated,
  mainGlow,
  mainGlowMask,
  mainHead,
  mainRingBack,
  mainRingFront,
};

function resolveAsset(assets, key) {
  if (!key) {
    return undefined;
  }
  return assets[key] || DEFAULT_ASSETS[key];
}

function MainVisual({ assets, mainVisualSrc }) {
  if (mainVisualSrc) {
    return (
      <Image
        src={mainVisualSrc}
        wrapperClassName={`${prefix}-main-visual-image`}
        width={228}
        height={188}
        alt=""
      />
    );
  }

  return (
    <div className={`${prefix}-main-visual`}>
      <Image
        src={assets.mainBase}
        wrapperClassName={`${prefix}-main-base`}
        width={228}
        height={135}
        alt=""
      />
      <Image
        src={assets.mainRingFront}
        wrapperClassName={`${prefix}-main-ring ${prefix}-main-ring-front`}
        width={143}
        height={57}
        alt=""
      />
      <Image
        src={assets.mainRingBack}
        wrapperClassName={`${prefix}-main-ring ${prefix}-main-ring-back`}
        width={143}
        height={71}
        alt=""
      />
      <Image
        src={assets.mainHead}
        wrapperClassName={`${prefix}-main-head`}
        width={82}
        height={118}
        alt=""
      />
      <Image
        src={assets.mainHead}
        wrapperClassName={`${prefix}-main-head ${prefix}-main-head-glow`}
        width={82}
        height={118}
        alt=""
      />
      <Image
        src={assets.mainGlow}
        wrapperClassName={`${prefix}-main-glow`}
        wrapperStyle={{
          WebkitMaskImage: `url(${assets.mainGlowMask})`,
          maskImage: `url(${assets.mainGlowMask})`,
        }}
        width={292}
        height={30}
        alt=""
      />
    </div>
  );
}

export default function UserProfileComplaintIndex(props = {}) {
  const {
    title = COMPLAINT_INDEX_TITLE,
    dateRange = COMPLAINT_INDEX_DATE_RANGE,
    complaintIndexLevel = COMPLAINT_INDEX_LEVEL,
    complaintIndexMaxLevel = COMPLAINT_INDEX_MAX_LEVEL,
    complaintIndexStarSrc,
    factors,
    keywords = DEFAULT_COMPLAINT_INDEX_KEYWORDS,
    assets = {},
    className,
    style,
    bodyClassName,
    mainVisualSrc,
    model,
    waterUserCode,
    requestParams = EMPTY_REQUEST_PARAMS,
    requestDisabled = false,
    onDateRangeChange,
    ...otherProps
  } = props;
  const phone = Object.prototype.hasOwnProperty.call(props, 'phone')
    ? props.phone
    : COMPLAINT_INDEX_DEFAULT_PHONE;

  const mergedAssets = useMemo(() => ({ ...DEFAULT_ASSETS, ...assets }), [assets]);
  const controlledViewModel = useMemo(
    () => (model ? buildComplaintIndexViewModel(model) : null),
    [model],
  );
  const [apiViewModel, setApiViewModel] = useState(null);
  const viewModel = controlledViewModel || apiViewModel;
  const normalizedFactors = useMemo(
    () => normalizeComplaintIndexFactors(viewModel?.factors || factors),
    [factors, viewModel],
  );
  const normalizedRating = useMemo(
    () => normalizeComplaintIndexRating(
      viewModel?.complaintIndexLevel ?? complaintIndexLevel,
      complaintIndexMaxLevel,
    ),
    [complaintIndexLevel, complaintIndexMaxLevel, viewModel],
  );
  const normalizedKeywords = useMemo(
    () => normalizeComplaintIndexKeywords(viewModel?.keywords || keywords),
    [keywords, viewModel],
  );
  const normalizedDateRange = useMemo(() => normalizeComplaintIndexDateRange(dateRange), [dateRange]);
  const normalizedDateRangeValue = useMemo(
    () => normalizeComplaintIndexDateRangeValue(dateRange || COMPLAINT_INDEX_DATE_RANGE_VALUE),
    [dateRange],
  );
  const [innerDateRange, setInnerDateRange] = useState(normalizedDateRangeValue);

  useEffect(() => {
    setInnerDateRange(normalizedDateRangeValue);
  }, [normalizedDateRangeValue]);

  useEffect(() => {
    if (model || requestDisabled) {
      return undefined;
    }

    let cancelled = false;
    const params = buildComplaintIndexRequestParams({
      phone,
      waterUserCode,
      dateRange: innerDateRange,
      extraParams: requestParams,
    });
    const complaintParams = { ...params };
    delete complaintParams.waterUserCode;

    Promise.allSettled([
      fetchComplaintBehaviorIndex(complaintParams),
      fetchMarketingUserStatistics(params),
    ]).then(([complaintResult, marketingResult]) => {
      if (cancelled) {
        return;
      }

      const complaintBehavior = complaintResult.status === 'fulfilled'
        ? complaintResult.value
        : null;
      const marketingUserStatistics = marketingResult.status === 'fulfilled'
        ? marketingResult.value
        : null;

      if (!complaintBehavior && !marketingUserStatistics) {
        setApiViewModel({ isEmpty: true });
        return;
      }

      setApiViewModel(buildComplaintIndexViewModel({
        complaintBehavior,
        marketingUserStatistics,
      }));
    });

    return () => {
      cancelled = true;
    };
  }, [innerDateRange, model, phone, requestDisabled, requestParams, waterUserCode]);
  const showEmpty = isComplaintIndexViewModelEmpty(viewModel);

  return (
    <InfoCard
      className={classNames(prefix, className)}
      bodyClassName={classNames(`${prefix}-body`, bodyClassName)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        <div className={`${prefix}-title-wrap`}>
          <Text text={title} className={`${prefix}-title`} />
          <div
            className={`${prefix}-title-stars`}
            aria-label={`${title}${normalizedRating.level}星`}
          >
            {Array.from({ length: normalizedRating.level }).map((_, index) => (
              <Image
                key={`complaint-index-star-${index}`}
                src={complaintIndexStarSrc || mergedAssets.level}
                wrapperClassName={`${prefix}-title-star`}
                width={16}
                height={16}
                alt=""
              />
            ))}
          </div>
        </div>
        <div className={`${prefix}-date-range`} aria-label={normalizedDateRange}>
          <DateRangePicker
            picker="month"
            maxMonths={12}
            format="YYYY-MM"
            value={innerDateRange}
            width={170}
            disableFuture={false}
            onChange={(nextDates, nextDayjsValues, dateStrings) => {
              const nextRange =
                Array.isArray(dateStrings) && dateStrings[0] && dateStrings[1]
                  ? dateStrings
                  : normalizedDateRangeValue;
              setInnerDateRange(nextRange);
              onDateRangeChange?.(nextDates, nextDayjsValues, nextRange);
            }}
          />
        </div>
      </div>
      <div className={`${prefix}-content`}>
        {showEmpty ? (
          <MyEmpty type="data" className={`${prefix}-empty`} />
        ) : (
          <>
            <div className={`${prefix}-factors`}>
              {normalizedFactors.map((item) => (
                <FactorLevel
                  key={item.key}
                  label={item.label}
                  theme={item.theme}
                  level={item.level}
                  maxLevel={item.maxLevel}
                  badgeSrc={item.badgeSrc || resolveAsset(mergedAssets, item.badgeKey)}
                  iconSrc={item.iconSrc || resolveAsset(mergedAssets, item.iconKey)}
                  icon={item.iconKey === '' ? '' : undefined}
                  starSrc={item.starSrc || mergedAssets.level}
                  className={`${prefix}-factor`}
                />
              ))}
            </div>
            <div className={`${prefix}-main`} aria-hidden>
              <MainVisual assets={mergedAssets} mainVisualSrc={mainVisualSrc} />
            </div>
            <div className={`${prefix}-word-cloud`}>
              {normalizedKeywords.map((item) => (
                <Text
                  key={item.key}
                  text={item.text}
                  className={classNames(
                    `${prefix}-keyword`,
                    `${prefix}-keyword-${item.classKey || item.key}`,
                    `${prefix}-keyword-${item.level}`,
                    item.tone && `${prefix}-keyword-${item.tone}`,
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </InfoCard>
  );
}
