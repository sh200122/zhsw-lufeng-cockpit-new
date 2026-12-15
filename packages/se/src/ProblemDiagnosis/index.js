import React, { useMemo } from 'react';
import classNames from 'classnames';
import { MarketingContainer, TroubleInfo } from '@vtx/co';
import { resolveProblemDiagnosisViewModel } from './logic';
import './index.less';

const prefix = 'se-problem-diagnosis';

export default function ProblemDiagnosis(props) {
  const {
    data,
    title,
    width,
    height,
    primaryProblem,
    secondaryProblem,
    className,
    bodyClassName,
    ...otherProps
  } = props;

  const viewModel = useMemo(
    () =>
      resolveProblemDiagnosisViewModel({
        data,
        title,
        width,
        height,
        primaryProblem,
        secondaryProblem,
      }),
    [data, title, width, height, primaryProblem, secondaryProblem],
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
        <TroubleInfo theme="primary" className={`${prefix}-item`}>
          {viewModel.primaryProblem}
        </TroubleInfo>
        <TroubleInfo
          theme="secondary"
          className={`${prefix}-item`}
        >
          {viewModel.secondaryProblem}
        </TroubleInfo>
      </div>
    </MarketingContainer>
  );
}
