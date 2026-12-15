const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert');

const componentFile = path.join(__dirname, 'index.js');
const styleFile = path.join(__dirname, 'index.less');

const componentSource = fs.readFileSync(componentFile, 'utf8');
const styleSource = fs.readFileSync(styleFile, 'utf8');

assert.match(
  componentSource,
  /headerClassName=\{`\$\{prefix\}-header \$\{prefix\}-source-header`\}/,
  '工单来源标题栏应复用统一 36px 标题条样式，并保留来源筛选的额外区样式',
);

assert.match(
  componentSource,
  /className=\{`\$\{prefix\}-container \$\{prefix\}-progress-container`\}[\s\S]*?headerClassName=\{`\$\{prefix\}-header`\}/,
  '高发工单分析标题栏应与 Figma 一致使用 36px 标题条',
);

assert.match(
  styleSource,
  /width:\s*403px;/,
  '工单分析整体宽度应严格为 403px',
);

assert.match(
  styleSource,
  /height:\s*515px;/,
  '工单分析整体高度应严格为 515px',
);

assert.match(
  styleSource,
  /&-title\s*\{\s*margin:\s*0 0 18px 0;/,
  '主标题与内容区之间应保持 18px 间距，且标题本身不再右移',
);

assert.match(
  styleSource,
  /&-sections\s*\{\s*display:\s*flex;[\s\S]*?gap:\s*18px;[\s\S]*?padding-left:\s*3px;/,
  '上下两块区间距应为 18px，容器整体左偏移应为 3px',
);

assert.doesNotMatch(
  styleSource,
  /margin-top:\s*4px;/,
  '内容区不应额外再加顶部间距，否则会偏离 Figma 的 y=49 起点',
);

assert.match(
  styleSource,
  /&-source-container\.co-container\s*\{\s*height:\s*206px;/,
  '工单来源容器总高度应为 206px',
);

assert.match(
  styleSource,
  /&-progress-container\.co-container\s*\{\s*height:\s*242px;/,
  '高发工单分析容器总高度应为 242px',
);

assert.match(
  styleSource,
  /&-source-body\s*\{\s*height:\s*170px;[\s\S]*?padding:\s*28px 14px 12px 12px;/,
  '工单来源内容区应按 Figma 保持 170px 高度与 28\/14\/12\/12 内边距',
);

assert.match(
  styleSource,
  /&-progress-body\s*\{\s*height:\s*206px;[\s\S]*?padding:\s*12px 12px 0 12px;/,
  '高发工单分析内容区应按 Figma 保持 206px 高度与 12px 顶部偏移',
);

assert.doesNotMatch(
  styleSource,
  /border:\s*1px solid #1064a7;/,
  '工单分析外层不应保留额外边框',
);

console.log('WorkOrderAnalysis component layout tests passed');
