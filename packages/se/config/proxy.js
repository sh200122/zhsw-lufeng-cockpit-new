/**
 * 代理配置
 * https://umijs.org/zh-CN/config#proxy
 */

const ENV = 'prd'; // 环境

export const target = {
    dev: 'http://183.129.170.219:8008/', // 开发环境
    test: 'http://183.129.170.219:8099/', // 测试环境
    // prd: 'http://123.53.52.205:8446/', // 正式环境
    prd: 'https://gspt.lfgps.cn:8446/', // 正式环境
}[ENV];

// const localLufengTarget = 'http://127.0.0.1:8879/';

const proxy = {};

['/cas', '/cloudFile', '/zuul/cloudFile', '/vortex', '/cloud', '/geoserver', '/device-ant4', '/audio'].map(
    v => {
        proxy[v] = {
            target: target,
            changeOrigin: true, //是否跨域
        };
    },
);

export default {
    '/cloud/zhsw-ysdh/': {
        //target: 'http://127.0.0.1:8881/', // 谷
        target: target,
        changeOrigin: true,
        // pathRewrite: { '^/cloud': '' },
    },
//     '/cloud/zhsw-lufeng': {
//        target: localLufengTarget,
//        changeOrigin: true,
//   },

    ...proxy,

    '/arcgis': {
        target: 'http://mapnew.geoq.cn/',
        changeOrigin: true,
    },
};
