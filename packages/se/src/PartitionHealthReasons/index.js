import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import {
  HorizontalBarChart,
  MarketingContainer,
  MyEmpty,
  PieChart,
  PipeHealthCard,
  Subtitle,
} from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import analysisBg from './assets/bg.png';
import analysisTitleBg from './assets/title.png';
import { fetchPartitionHealthReasonsKanbanData } from '../service/service';
import {
  buildPartitionHealthReasonsModelFromKanbanData,
  hasPartitionHealthReasonsAnalysisData,
  hasPartitionHealthReasonsBarChartData,
  hasPartitionHealthReasonsCardsData,
  hasPartitionHealthReasonsPieChartData,
  normalizePartitionHealthReasonsModel,
  PARTITION_HEALTH_REASONS_EMPTY_TEXT,
  PARTITION_HEALTH_REASONS_LOADING_TEXT,
  resolvePartitionHealthReasonsRuntimeState,
} from './logic';
import './index.less';

const prefix = 'se-partition-health-reasons';
const analysisArrow =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAKCAYAAACJxx+AAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAQlJREFUeAFNkE1LAlEUhs8dpytBgxBk5KYgISKCjApaRLQJoqQ2/gDXQbugVdQ/aN8vKGiTi4KgD2ghfqALBUF0oYIbPxBEmave17nDqHNW57zP4T0fRE5477KnBGhWysgVMwHYNF4oRj/wOIxNGmCXCz4u2qPhSp+SoX8EHF3TLlJiV3Gz+vXEgx6jVTMrNEf5cAL7lizpvIT2TbF+bbtEHrj/HR++N/yFyxhFfytRTQ1ikgnFg0cHDAPLm4GppSRMQZcpc1vBrcgrNz7xPf/ci4XiaF5lxA65T/I+Fm5paf14cU1fDvjpLL3HGvaSkybZ7Qz5qi43EnRowaajy+lD9Pvciev+qfMYsblbCs4tTzUAAAAASUVORK5CYII=';
const analysisSideBeamLarge =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAqCAYAAACKnsqLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAqJJREFUeAGtlM9LG0EUx78zm/2VmJgfakwtIpVgKBTEHgrF9lCwXuyp9CxI8dJ7zzn00r+g9Q/oqdBfpxYvpUqhhV4E0QZtEa1rflSMZrPJ7s5Md61FMZv10i/MzvLmw5v3Zt4boCgoHmzrgDeHiB6P9loK84Z2EQi4Doe+3HcxKHJMTmUGvR8SDmoWcfZk4AWS4aCvnwlT1qyxi0ETDi23ByCCsz81Ril1v5lM/4hL4aBMCPuNlpCRDwd9HSWa/CtL4u16PBz0DYYU18bH+sNBpUKpCbW1iF4sLMghYIIKwz5Qd8ysPnkvFwzSHgH6Q9gKY4oeu22VcjQY5A0C9wpig1KUx1gWT+tpLK2kgrduSkxVFIU4xIylcAeFUb1LjDLdL6E6mBDRnin1PvqiVczPy52gLwY4dVgjd5VxFL5rmH2cCgQlGXTLEAfXc0TKDg3P4OZoI9ijb5RAtg3ncGZOeQRCmn67dO2Tnbpsz96iN457qUh4VzATFfLiqigBhPseI0EQ5+D5IRJ798R95tWn5m3f6vDIGEQ2jXjFEvrGkv0SK+VEcDI2XH1ApPc+OSWzHKvi9fOArD1vyatm3wH3auO9+8prj34Ui81zoH38tWSu9makjLHeetNT2uD/Vs9UT1pAWyTtX/GG6TBqPczsNCbytU7Qq56IOh2VBCP1ivsBU5a/JjpB23WFrcmRAinApJ+xubR/NvzTc1RclR5JNcjOgDMtGxifNs+CJx7L3kOVVxx11/EiMNCoHeKcTsCsN6ptJSMVeD6ygsn+oy6gHwS3uK2MRK7hCwJ0Cooao7kUaU6Q3XDQTqZxma2hi05eXJtLSA7bGWk5HOQRhrgKzJFqOCglFY/cRIj+HjiveLO8FQZSrHr32aB1TIyZ+B/6A4wmALoJxzgmAAAAAElFTkSuQmCC';
const analysisSideBeamSmall =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAdCAYAAABmH3YuAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAbtJREFUeAFt0T1oFEEYBuB3fnZu9/ZyXk5DLgEJelpIFJSAhWBjEUTERm1stLMQrOzd0kJQSC1aH5h0tqfEQrA1IEmaXI7kksBdLpfcz+7sTHa5hM3k9oUpvnlmvuFjAE9TvGu4SAnFCgi2Pk8CmoziLDSCJxQfkB/FOHv7fWsa19MxV9BqszsBz6OjyDo0/NMa4N6b0ijGOXB6mfyl2XQkdqB/oIjKiogrE3M7lDcivDEzHlU6wV58tkPBlbIX3ZuoVFiCTrT6M9LKasX+HzyOKmG2zUgqjpjvPnIeYPm5MjGwsFdH+9Ycn8ytNq/hlWcbQwsr5PUNtTk/Z7/F1/e+gSGBrjd198Xr7DMQogxkGmSqSLJLXzrfUa1yfhb9APLKVXp5+ePRS7QWmXGzMM3y2//kYe1+aR0LC4MEfR72Cm2387P/C/hGzVHcNUacC+ONi2NLwIaMt4Zv+kJzUra1VIXBU/obdzyZ3LQCJQe5HnNkF7fRPm02RH9McLEr1F2xGs2nTSQtqZko0xBVnPxlgiHzaTmT7z4k2zj5yzNtBdVFZw3nMkRempD7+JuOTi3AJ9JMx6n5GlJyDI68lr7eV8MBAAAAAElFTkSuQmCC';
const analysisSideChevronDown =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAQCAYAAAAiYZ4HAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAetJREFUeAGFT0toE1EUvXcybyammYxOmiCxP4pFEZpIqZS6EEsLiq4U4sI/uBB/myxcuDHgwp0Ld1mIKK4iuBBRENGNaFwIdVEVtIXUomlLWqcmk8z3OhkykJYpPfDgnXPPuR+EFkrVmPS2wTBMtJbrXYE2lNulmNW7i6cBGf9NxaotDf2i9IbiNA+cYwKvXcY/0iOX2y5nLj8LFUCkdYEW9ryn1MJvcGQbmBoBI2k1wxdOhn/lER0IBBFOlmlQeUk9YyUays7MCLAVssVi6FaN0ue+VLo2NUnXnsWVM09iiavFqBfKFkNeoVBgbgc5mr2f8NdH7xWIl0VIW7ph4ICwWDuCSz0faNviD3MvMxmI+2FudRRVP+BhN5G48tgacUyjKfRHVLvc6LYE3unOsPnZDC75Ps7//ETU9w3Wvys7ubijgcLJKA4fYGud5kCc/troH/mknzhfNcfbEm70uFMO851Cbm4h00HdQJ6D9jZeOvqRTjllOA4SaFoEbsAEWp7+ivKOCgmWgrp6CG+uG5d4R5fq3/TRkCwkxSZeNLfDPWPZ+BvuE6Krx/BK20v+0bg8gQ/6Doo2sw2b74LX2LRDqbQwPlV7et03B9wCcLRC08nn+ufJWaoP332xI+jojSHMaTQ9dufhUJD5P8DdtVqh+V0cAAAAAElFTkSuQmCC';
const analysisSideChevronUp =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAQCAYAAAAiYZ4HAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAelJREFUeAF9UEtrE2EUPXcyjzRprEljSxtTqBqFxOAiC4Ui2IULQRGRuNGt4kIsKIjuRv+Dv0AXtV1Il121lLiwFhe2aYopVJtHVeKQR/OaSebaUSKZpPQs7sd3v3PP+e4B7BBiD1TXTJON67OfLxzcCUeAVFUVru7yd/+CvnJxg2uxN9/Geoeo6+TTn3j2V0pvuhX5bKNhbHqCUljZ2L6y/TjU/P+FDtm7yC9+rBp5khzKwzuY4mFJ07ZaiULgzOtu8b/FtcL3sWtGHR7BqNykpx21gSWewZ4ZlL2CWbpGz7pdbHj1szbVv+I/nlXMbst4uhJ+lxJ89zS+3N3v8GwJxNaqY7mMfM6AWHM0WuJkVCx+PE+bfTYW/An2pL9IE/WCXqFhZNo6t9Y/wBlM8Dh6YqWTGXZqS4gQwVBC2NEuURlJlt1JhKU6qD2BTGWaCtaAaEWaffJcBkaTQLldnVf1uDonz0dIr8bn1lFadfocbkcnfvQickB+pHH0bvr3MRwC29KqysLiDZz6mkd9dBADI0B2eZoahw8wU2AZgeIejOMKpKIIY6gJJR9HDkTtvpQG3+NEaQdNcoJztykr7kMv76Puf4sRS8zusLDl8aYkgeomay9D5c7juLrmaviGRDMoCsVbk0Wr9wcROL7V6CcxlwAAAABJRU5ErkJggg==';
const INITIAL_FETCH_STATE = {
  loading: false,
  loaded: false,
};

function SectionTitle({ title, className }) {
  return (
    <div className={classNames(`${prefix}-section-title`, className)}>
      <Subtitle title={title} />
    </div>
  );
}

function SectionEmpty({ type = 'data', text, className }) {
  return (
    <div className={classNames(`${prefix}-section-empty`, className)}>
      <MyEmpty type={type} text={text} className={`${prefix}-empty-state`} />
    </div>
  );
}

function AnalysisParagraph({ paragraph }) {
  return (
    <div className={`${prefix}-analysis-paragraph`}>
      <Image
        src={analysisArrow}
        alt=""
        width={8}
        height={10}
        wrapperClassName={`${prefix}-analysis-arrow`}
      />
      <div className={`${prefix}-analysis-line`}>
        {paragraph.segments.map((segment, index) => (
          <Text
            key={`${paragraph.key}-${index}`}
            text={segment.text}
            className={classNames(
              `${prefix}-analysis-text`,
              `${prefix}-analysis-text-${segment.tone || 'base'}`,
              segment.strong && `${prefix}-analysis-text-strong`,
            )}
          />
        ))}
      </div>
    </div>
  );
}

function mergeModelSources(baseModel, overrideModel) {
  if (!baseModel) {
    return overrideModel || {};
  }

  return {
    ...baseModel,
    ...overrideModel,
    sectionTitles: {
      ...(baseModel.sectionTitles || {}),
      ...(overrideModel?.sectionTitles || {}),
    },
    barChart: {
      ...(baseModel.barChart || {}),
      ...(overrideModel?.barChart || {}),
    },
    pieChart: {
      ...(baseModel.pieChart || {}),
      ...(overrideModel?.pieChart || {}),
    },
    analysis: {
      ...(baseModel.analysis || {}),
      ...(overrideModel?.analysis || {}),
    },
  };
}

export default function PartitionHealthReasons(props = {}) {
  const {
    model,
    partitionId,
    month,
    width = 1568,
    className,
    style,
    ...otherProps
  } = props;
  const [remoteModel, setRemoteModel] = useState(null);
  const [fetchState, setFetchState] = useState(INITIAL_FETCH_STATE);
  const runtimeState = resolvePartitionHealthReasonsRuntimeState({
    partitionId,
    month,
  });
  const isApiMode = runtimeState.shouldFetchRemote;

  useEffect(() => {
    if (!partitionId) {
      setRemoteModel(null);
      setFetchState(
        runtimeState.hasRuntimeParams
          ? {
              loading: false,
              loaded: true,
            }
          : INITIAL_FETCH_STATE,
      );
      return undefined;
    }

    let cancelled = false;
    setFetchState({
      loading: true,
      loaded: false,
    });

    fetchPartitionHealthReasonsKanbanData({ partitionId, month })
      .then((data) => {
        if (cancelled) {
          return;
        }

        setRemoteModel(buildPartitionHealthReasonsModelFromKanbanData(data));
        setFetchState({
          loading: false,
          loaded: true,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setRemoteModel(null);
          setFetchState({
            loading: false,
            loaded: true,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [month, partitionId, runtimeState.hasRuntimeParams]);

  const resolvedModel = normalizePartitionHealthReasonsModel(
    mergeModelSources(remoteModel, model),
    { useStaticFallback: runtimeState.useStaticFallback },
  );
  const showLoading = isApiMode && fetchState.loading;
  const showCards = !showLoading && (
    !isApiMode || hasPartitionHealthReasonsCardsData(resolvedModel.cards)
  );
  const showBarChart = !showLoading && (
    !isApiMode || hasPartitionHealthReasonsBarChartData(resolvedModel.barChart)
  );
  const showPieChart = !showLoading && (
    !isApiMode || hasPartitionHealthReasonsPieChartData(resolvedModel.pieChart)
  );
  const showAnalysis = !showLoading && (
    !isApiMode || hasPartitionHealthReasonsAnalysisData(resolvedModel.cards)
  );

  return (
    <div
      className={classNames(prefix, className)}
      style={{
        width,
        '--module-width': `${width}px`,
        ...style,
      }}
      {...otherProps}
    >
      <MarketingContainer
        title={resolvedModel.title}
        subTitle={resolvedModel.subTitle}
        titleType="special"
        width={width}
        height={881}
        className={`${prefix}-container`}
        headerClassName={`${prefix}-header`}
        titleClassName={`${prefix}-title`}
        subTitleClassName={`${prefix}-sub-title`}
        bodyClassName={`${prefix}-body`}
      >
        <SectionTitle title={resolvedModel.sectionTitles.healthAnalysis} />
        {showLoading ? (
          <SectionEmpty text={PARTITION_HEALTH_REASONS_LOADING_TEXT} />
        ) : showCards ? (
          <div className={`${prefix}-cards`}>
            {resolvedModel.cards.map((item) => (
              <PipeHealthCard
                key={item.key}
                className={`${prefix}-card`}
                style={{ width: '100%' }}
                label={item.label}
                value={item.value}
                unit={item.unit}
                theme={item.theme}
              />
            ))}
          </div>
        ) : (
          <SectionEmpty text={PARTITION_HEALTH_REASONS_EMPTY_TEXT.cards} />
        )}

        <SectionTitle
          title={resolvedModel.sectionTitles.healthLength}
          className={`${prefix}-section-title-health-length`}
        />
        <div className={`${prefix}-bar-chart`}>
          {showLoading ? (
            <SectionEmpty
              type="charts"
              text={PARTITION_HEALTH_REASONS_LOADING_TEXT}
              className={`${prefix}-section-empty-chart`}
            />
          ) : showBarChart ? (
            <HorizontalBarChart
              data={resolvedModel.barChart.rows}
              legend={resolvedModel.barChart.legend}
              colors={resolvedModel.barChart.colors}
              unit={resolvedModel.barChart.unit}
              axisUnit={resolvedModel.barChart.axisUnit}
              maxValue={resolvedModel.barChart.maxValue}
              xAxisData={resolvedModel.barChart.xAxisData}
              showSegmentLabel
              segmentLabelMinValue={8}
              chartHeight={308}
              gridLeft={32}
              gridRight={12}
              gridTop={0}
              gridBottom={24}
            />
          ) : (
            <SectionEmpty
              type="charts"
              text={PARTITION_HEALTH_REASONS_EMPTY_TEXT.barChart}
              className={`${prefix}-section-empty-chart`}
            />
          )}
        </div>

        <SectionTitle
          title={resolvedModel.sectionTitles.ageAnalysis}
          className={`${prefix}-section-title-age`}
        />
        <div className={`${prefix}-bottom`}>
          <div className={`${prefix}-pie-panel`}>
            {showLoading ? (
              <SectionEmpty
                type="charts"
                text={PARTITION_HEALTH_REASONS_LOADING_TEXT}
                className={`${prefix}-section-empty-pie`}
              />
            ) : showPieChart ? (
              <div className={`${prefix}-pie-chart-wrap`}>
                <div className={`${prefix}-pie-chart-clip`}>
                  <PieChart
                    data={resolvedModel.pieChart.data}
                    total={resolvedModel.pieChart.total}
                    totalLabel={resolvedModel.pieChart.totalLabel}
                    chartSize={resolvedModel.pieChart.chartSize}
                    legendWidth={resolvedModel.pieChart.legendWidth}
                    legendScrollCount={4}
                    gap={0}
                    unit=""
                    className={`${prefix}-pie-chart`}
                  />
                </div>
                <div className={`${prefix}-pie-center-cover`} aria-hidden />
              </div>
            ) : (
              <SectionEmpty
                type="charts"
                text={PARTITION_HEALTH_REASONS_EMPTY_TEXT.pieChart}
                className={`${prefix}-section-empty-pie`}
              />
            )}
          </div>

          <div className={`${prefix}-analysis`}>
            <div className={`${prefix}-analysis-side`}>
              <Image
                src={analysisTitleBg}
                alt=""
                width={26}
                height={154}
                wrapperClassName={`${prefix}-analysis-side-bg`}
              />
              <Image
                src={analysisSideChevronDown}
                alt=""
                width={12}
                height={16}
                wrapperClassName={`${prefix}-analysis-side-chevron-top`}
              />
              <Image
                src={analysisSideBeamLarge}
                alt=""
                width={10}
                height={42}
                wrapperClassName={`${prefix}-analysis-side-beam-large`}
              />
              <Image
                src={analysisSideBeamSmall}
                alt=""
                width={7}
                height={29}
                wrapperClassName={`${prefix}-analysis-side-beam-small`}
              />
              <div className={`${prefix}-analysis-side-label`}>
                <Text text="分" className={`${prefix}-analysis-side-text`} />
                <Text text="析" className={`${prefix}-analysis-side-text`} />
              </div>
              <Image
                src={analysisSideChevronUp}
                alt=""
                width={12}
                height={16}
                wrapperClassName={`${prefix}-analysis-side-chevron-bottom`}
              />
            </div>
            {showLoading ? (
              <SectionEmpty
                text={PARTITION_HEALTH_REASONS_LOADING_TEXT}
                className={`${prefix}-section-empty-analysis`}
              />
            ) : showAnalysis ? (
              <div className={`${prefix}-analysis-copy`}>
                {resolvedModel.analysis.paragraphs.map((paragraph) => (
                  <AnalysisParagraph key={paragraph.key} paragraph={paragraph} />
                ))}
              </div>
            ) : (
              <SectionEmpty
                text={PARTITION_HEALTH_REASONS_EMPTY_TEXT.analysis}
                className={`${prefix}-section-empty-analysis`}
              />
            )}
            <Image
              src={analysisBg}
              alt=""
              width={188}
              height={188}
              wrapperClassName={`${prefix}-analysis-illustration`}
            />
          </div>
        </div>
      </MarketingContainer>
    </div>
  );
}
