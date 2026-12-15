import { defineConfig } from 'dumi';
import path from 'path';
import proxy, { target } from './config/proxy';
const cesiumSource = 'node_modules/cesium/Source';
const cesiumWorkers = '../Build/Cesium/Workers';
const seSrc = path.join(__dirname, 'src');
const coSrc = path.join(__dirname, '../co/src');
const uiSrc = path.join(__dirname, '../ui/src');

export default defineConfig({
  outputPath: 'docs-dist',
  themeConfig: {
    name: '@vtx/se',
  },
  // base: '/packages/se',
  // publicPath: '/packages/se/',
  lessLoader: {
    modifyVars: {
      'root-entry-name': 'default',
    },
  },
  proxy: {
    ...proxy,
    '/casServer': {
      target,
      changeOrigin: true,
    },
    '/visplugin': {
      target,
      changeOrigin: true,
    },
  },

  headScripts: [
    {
      src: `/visplugin/webrtc/adapter-7.4.0.min.js`,
    },
    { src: `/visplugin/webrtc/srs.sdk.js` },
    { src: `/visplugin/webrtc/winlin.utility.js` },
    { src: `/visplugin/WSPlayer/PlayerControl.js` },
    { src: `/visplugin/WSPlayer/WSPlayer.js` },
    { src: `/visplugin/mpegts/mpegts.js` },
    { src: `/visplugin/bd/js/DPlayer.min.js` },
    { src: `/visplugin/bd/js/flv.min.js` },
    { src: `/visplugin/bd/js/cmsv6player.min.js` },
    { src: `/visplugin/h5player.min.js` },
  ],
  copy: [
    { from: path.join(cesiumSource, cesiumWorkers), to: 'docs-dist/Workers' },
    { from: path.join(cesiumSource, 'Assets'), to: 'docs-dist/Assets' },
    { from: path.join(cesiumSource, 'Widgets'), to: 'docs-dist/Widgets' },
    { from: path.join(cesiumSource, 'ThirdParty'), to: 'docs-dist/ThirdParty' },
  ],
  alias: {
    '@vtx/se': seSrc,
    '@vtx/co': coSrc,
    '@vtx/ui': uiSrc,
    cesium$: path.resolve(cesiumSource, 'Cesium'),
  },
  extraBabelIncludes: [seSrc, coSrc, uiSrc],
  define: {
    CESIUM_BASE_URL: '/',
  },
  extraBabelPlugins: [
    [
      'import',
      {
        libraryName: '@vtx/cs-map',
        style: 'css',
      },
      '@vtx/cs-map',
    ],
    ['import', { libraryName: '@vtx/modals2', style: 'less' }, '@vtx/modals2'],
    ['import', { libraryName: '@vtx/popup', style: 'less' }, '@vtx/popup'],
  ],
});
