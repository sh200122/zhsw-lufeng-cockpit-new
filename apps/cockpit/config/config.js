import { defineConfig } from 'umi';
import routes from './routes';
import proxy from './proxy';
import zhCN from 'antd/locale/zh_CN';

import path from 'path';
import webpack from 'webpack';

const antdStyleStub = path.join(__dirname, '../scripts/antd-style-stub.js');
const antdV4LessRoot = path.join(
    __dirname,
    '../../../node_modules/.pnpm/antd@4.24.16_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/antd',
);
const antdV4LessThemes = path.join(antdV4LessRoot, 'lib/style/themes/index.less');
const antdV4CssAliases = {
    'antd/lib/button/style/css': path.join(antdV4LessRoot, 'lib/button/style/css.js'),
    'antd/lib/popover/style/css': path.join(antdV4LessRoot, 'lib/popover/style/css.js'),
    'antd/lib/slider/style/css': path.join(antdV4LessRoot, 'lib/slider/style/css.js'),
    'antd/lib/space/style/css': path.join(antdV4LessRoot, 'lib/space/style/css.js'),
    'antd/lib/spin/style/css': path.join(antdV4LessRoot, 'lib/spin/style/css.js'),
};

const cesiumSource = 'node_modules/cesium/Source';
const cesiumWorkers = '../Build/Cesium/Workers';
const coSrc = path.join(__dirname, '../../../packages/co/src');
const uiSrc = path.join(__dirname, '../../../packages/ui/src');
const seSrc = path.join(__dirname, '../../../packages/se/src');

export default defineConfig({
    // 配置路由
    routes,
    // 配置代理能力。
    proxy,
    // 配置 favicon 地址（href 属性）
    favicons: ['/favicon.ico'],
    // 开发环境下，可以保持组件状态
    fastRefresh: true,
    // 配置是否让生成的文件包含 hash 后缀，通常用于增量发布和避免浏览器加载缓存。
    hash: true,
    // https://umijs.org/zh-CN/config#history
    history: { type: 'hash' },
    manifest: {
        basePath: './',
    },
    dva: {},
    publicPath: process.env.NODE_ENV === 'production' ? './' : '/',
    // 解决编译报Variable @root-entry-name is undefined问题
    lessLoader: {
        modifyVars: {
            'root-entry-name': 'default',
        },
    },
    copy: [
        { from: path.join(cesiumSource, cesiumWorkers), to: 'dist/Workers' },
        { from: path.join(cesiumSource, 'Assets'), to: 'dist/Assets' },
        { from: path.join(cesiumSource, 'Widgets'), to: 'dist/Widgets' },
        { from: path.join(cesiumSource, 'ThirdParty'), to: 'dist/ThirdParty' },
    ],
    // 主题色
    theme: {
        '@font-size-base': `${process.env.FONT_SIZE_BASE}px`,
    },
    // 国际化插件
    // https://umijs.org/zh-CN/plugins/plugin-locale
    locale: {
        default: 'zh-CN',
        antd: true,
        baseNavigator: false,
    },
    // 解决react多实例问题
    // mfsu: {
    //     shared: {
    //         react: {
    //             singleton: true,
    //         },
    //     },
    //     mfName: 'mf',
    //     strategy: 'normal',
    //     // babel-plugin-import expands @vtx/components to lib/*/style subpaths that MFSU cannot expose
    //     // @vtx/ol-map-layer uses many lib/* subpath entrypoints that MFSU splits into unstable async chunks
    //     exclude: [
    //         '@vtx/components',
    //         /@vtx\/components/,
    //         '@vtx/cs-map',
    //         /@vtx\/cs-map/,
    //         '@vtx/ol-map',
    //         /@vtx\/ol-map/,
    //         '@vtx/ol-map-layer',
    //         /@vtx\/ol-map-layer/,
    //     ],
    // },
    mfsu: false,
    antd: {
        style: 'css',
        configProvider: {
            locale: zhCN,
        },
    },
    // https://umijs.org/zh-CN/config#cssloader
    cssLoaderModules: {
        exportLocalsConvention: 'camelCase',
    },
    // https://umijs.org/docs/api/config#jsminifieroptions
    // 生产环境移除console和debugger
    jsMinifierOptions: {
        drop: ['debugger'],
    },
    scripts: [
        { src: './resources/lib/jquery.min.js' },
        { src: './resources/lib/polyfill-ie.min.js' },
        { src: './resources/lib/polyfill.min.js' },
        { src: `/visplugin/webrtc/adapter-7.4.0.min.js` },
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
    links: [
        {
            href: `/visplugin/WSPlayer/player.css`,
            rel: 'stylesheet',
        },
        {
            href: `/visplugin/bd/css/DPlayer.min.css`,
            rel: 'stylesheet',
        },
    ],

    metas: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    // 配置额外的 babel 插件。
    // https://umijs.org/zh-CN/config#extrababelplugins
    // 按需加载antd和lodash
    extraBabelPlugins: [
        // https://git.cloudhw.cn:3443/front-end/react-components
        ['import', { libraryName: '@vtx/components', style: true }, 'vtx-components'],
        [
            'import',
            {
                libraryName: '@ant-design/icons',
                customName: (name) => {
                    return `@ant-design/icons/lib/icons/${name}`;
                },
                camel2DashComponentName: false,
            },
            '@ant-design/icons',
        ],
        [
            'import',
            { libraryName: 'lodash', libraryDirectory: '', camel2DashComponentName: false },
            'lodash',
        ],
        ['import', { libraryName: '@vtx/utils', camel2DashComponentName: false }, '@vtx/utils'],
        // https://ahooks.js.org/zh-CN
        ['import', { libraryName: 'ahooks', camel2DashComponentName: false }, 'ahooks'],
        ['import', { libraryName: '@vtx/cs-map', style: 'css' }, '@vtx/cs-map'],
        ['import', { libraryName: '@vtx/modals2', style: 'less' }, '@vtx/modals2'],
        ['import', { libraryName: '@vtx/player', style: 'css' }, '@vtx/player'],
    ],
    extraBabelIncludes: [coSrc, uiSrc, seSrc],
    chainWebpack(config) {
        config.plugin('antd-style-stub').use(webpack.NormalModuleReplacementPlugin, [
            /^antd\/(lib|es)\/.+\/style(\.js)?$/,
            antdStyleStub,
        ]);
        const alias = config.resolve.alias
            .set('~antd', antdV4LessRoot)
            .set('antd/lib/style/themes/index.less', antdV4LessThemes)
            .set('~antd/lib/style/themes/index.less', antdV4LessThemes);
        Object.entries(antdV4CssAliases).forEach(([key, value]) => {
            alias.set(key, value);
        });
    },
    alias: {
        '@vtx/co': coSrc,
        '@vtx/ui': uiSrc,
        '@vtx/se': seSrc,
        cesium$: path.resolve(cesiumSource, 'Cesium'),
        '~antd': antdV4LessRoot,
        'antd/lib/style/themes/index.less': antdV4LessThemes,
        '~antd/lib/style/themes/index.less': antdV4LessThemes,
        ...antdV4CssAliases,
    },
    define: {
        'process.env.UMI_ENV': process.env.UMI_ENV,
        SDK_TYPES: '',
        CESIUM_BASE_URL: process.env.NODE_ENV === 'production' ? './' : '/',
    },
    title: 'cockpit',
    esbuildMinifyIIFE: true,
});
