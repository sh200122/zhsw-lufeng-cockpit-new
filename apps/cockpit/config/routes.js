/**
 * 路由
 * https://umijs.org/zh-CN/config#routes
 * https://umijs.org/zh-CN/docs/routing
 */
const routes = [
    {
        path: '/cockpit',
        component: '@/pages/cockpit',
        title: '驾驶舱',
        routes: [
            {
                path: '',
                redirect: 'dataAssetCockpit',
            },
            {
                path: 'dataAssetCockpit',
                component: '@/pages/DataAssetCockpit',
                title: '数据总览',
            },
            {
                path: 'waterSupplyDispatch',
                component: '@/pages/WaterSupplyDispatch',
                title: '供水调度',
            },
            {
                path: 'precisionMarketing',
                component: '@/pages/PrecisionMarketing',
                title: '精准营销',
            },
            {
                path: 'efficientMarketing',
                component: '@/pages/EfficientMarketing',
                title: '高效经营',
            },
            {
                path: 'serviceQuality',
                component: '@/pages/ServiceQuality',
                title: '服务提质',
            },
        ],
    },
    {
        path: '/ZeroTonWaterUsageAnalysis',
        component: '@/pages/zeroTonWaterUsageAnalysis',
        title: '零吨水用量分析',
        layout: false,
    },
    {
        path: '/waterVolumeSurged',
        component: '@/pages/WaterVolumeSurged',
        title: '水量骤增分析',
        layout: false,
    },
    {
        path: '/waterSharpDecline',
        component: '@/pages/WaterSharpDecline',
        title: '水量骤减分析',
        layout: false,
    },
    {
        path: '/403',
        component: '@/pages/403',
        title: '403',
    },
    // 不可删除
    { path: '', component: '@/pages/404' },
];

export default [
    {
        path: '/',
        component: process.env.MENU ? '@/layouts/menu' : '@/layouts/layouts',
        routes,
    },
].filter((item) => item);
