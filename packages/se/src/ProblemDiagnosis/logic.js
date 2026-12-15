import React from 'react';

export const PROBLEM_DIAGNOSIS_TITLE = '问题诊断';

export const PROBLEM_DIAGNOSIS_SIZE = {
  width: 1568,
  height: 265,
};

export const DEFAULT_PRIMARY_PROBLEM = {
  lines: [
    {
      segments: [
        { text: '夜间最小流量(MNF)异常升高，环比增加' },
        { highlight: '25%' },
        { emphasis: '，' },
      ],
    },
    '判定存在物理漏损。 结合管网铺设年限分析，',
    '判断为管网老化导致的暗漏可能性较大。',
  ],
};

export const DEFAULT_SECONDARY_PROBLEM = {
  lines: [
    '部分大用户用水量存在异常波动，表观损失指数偏高， ',
    '建议开展专项稽查行动',
  ],
};

const TEXT_CLASS = 'se-problem-diagnosis-text';
const EMPHASIS_CLASS = 'se-problem-diagnosis-emphasis';

function isReactNode(value) {
  return React.isValidElement(value);
}

function normalizeLines(problem, fallback) {
  if (problem == null || problem === '') {
    return fallback.lines;
  }

  if (typeof problem === 'string') {
    return [problem];
  }

  if (isReactNode(problem)) {
    return problem;
  }

  if (Array.isArray(problem.lines)) {
    return problem.lines;
  }

  if (Array.isArray(problem)) {
    return problem;
  }

  if (problem.beforeText || problem.highlight || problem.afterText) {
    return [
      {
        segments: [
          ...(problem.beforeText ? [{ text: problem.beforeText }] : []),
          ...(problem.highlight ? [{ highlight: problem.highlight }] : []),
          ...(problem.afterText
            ? [{ text: problem.afterText }]
            : [{ emphasis: '，' }]),
        ],
      },
    ];
  }

  return fallback.lines;
}

function renderSegment(segment, index) {
  if (segment == null || segment === '') {
    return null;
  }

  if (typeof segment === 'string') {
    return segment;
  }

  if (segment.highlight) {
    return (
      <span key={`highlight-${index}`} className="co-trouble-info-highlight">
        {segment.highlight}
      </span>
    );
  }

  if (segment.emphasis) {
    return (
      <span key={`emphasis-${index}`} className={EMPHASIS_CLASS}>
        {segment.emphasis}
      </span>
    );
  }

  return segment.text ?? null;
}

function renderLine(line, index) {
  if (line == null || line === '') {
    return null;
  }

  if (typeof line === 'string') {
    return (
      <p key={`line-${index}`} className={`${TEXT_CLASS}-line`}>
        {line}
      </p>
    );
  }

  if (Array.isArray(line.segments)) {
    return (
      <p key={`line-${index}`} className={`${TEXT_CLASS}-line`}>
        {line.segments.map((segment, segmentIndex) =>
          renderSegment(segment, segmentIndex),
        )}
      </p>
    );
  }

  return null;
}

export function buildProblemTextContent(problem, fallback) {
  const normalized = normalizeLines(problem, fallback);

  if (typeof normalized === 'string' || isReactNode(normalized)) {
    return normalized;
  }

  if (!Array.isArray(normalized) || normalized.length === 0) {
    return null;
  }

  return (
    <div className={TEXT_CLASS}>
      {normalized.map((line, index) => renderLine(line, index))}
    </div>
  );
}

export function buildPrimaryProblemContent(problem = DEFAULT_PRIMARY_PROBLEM) {
  return buildProblemTextContent(problem, DEFAULT_PRIMARY_PROBLEM);
}

export function buildSecondaryProblemText(problem = DEFAULT_SECONDARY_PROBLEM) {
  return buildProblemTextContent(problem, DEFAULT_SECONDARY_PROBLEM);
}

export function resolveProblemDiagnosisViewModel(props = {}) {
  const source = props.data || props;

  return {
    title: source.title ?? PROBLEM_DIAGNOSIS_TITLE,
    width: source.width ?? PROBLEM_DIAGNOSIS_SIZE.width,
    height: source.height ?? PROBLEM_DIAGNOSIS_SIZE.height,
    primaryProblem: buildPrimaryProblemContent(source.primaryProblem),
    secondaryProblem: buildSecondaryProblemText(source.secondaryProblem),
  };
}
