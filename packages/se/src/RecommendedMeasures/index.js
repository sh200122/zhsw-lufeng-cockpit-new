import React, { useMemo } from 'react';
import classNames from 'classnames';
import { MarketingContainer, SuggestionInfo } from '@vtx/co';
import { resolveRecommendedMeasuresViewModel } from './logic';
import './index.less';

const prefix = 'se-recommended-measures';

export default function RecommendedMeasures(props) {
  const {
    data,
    title,
    width,
    height,
    measures,
    className,
    bodyClassName,
    ...otherProps
  } = props;

  const viewModel = useMemo(
    () =>
      resolveRecommendedMeasuresViewModel({
        data,
        title,
        width,
        height,
        measures,
      }),
    [data, title, width, height, measures],
  );

  return (
    <MarketingContainer
      title={viewModel.title}
      width={viewModel.width}
      height={viewModel.height}
      className={classNames(prefix, className)}
      bodyClassName={classNames(`${prefix}-body`, bodyClassName)}
      {...otherProps}
    >
      <div className={`${prefix}-list`}>
        {viewModel.measures.map((item, index) => (
          <SuggestionInfo
            key={`${item.text}-${index}`}
            text={item.text}
            block={item.block}
            className={`${prefix}-item`}
          />
        ))}
      </div>
    </MarketingContainer>
  );
}
