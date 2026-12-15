import { defineConfig } from 'dumi';
import path from 'path';

const uiSrc = path.join(__dirname, '../ui/src');

export default defineConfig({
  themeConfig: {
    name: '@vtx/co',
  },
  alias: {
    '@vtx/ui': uiSrc,
  },
  extraBabelIncludes: [uiSrc],
});
