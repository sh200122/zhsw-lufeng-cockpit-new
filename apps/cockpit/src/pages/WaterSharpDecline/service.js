import http from '@/utils/request';
import { request, getVtxToken } from '@vtx/utils';


export const service = (function (url) {
    return {
        // 表格查询
        page: (params) => {
            return request.post(`/cloud/ecgs/api/waterUsageAnalysis/page?page=${params.page}&size=${params.size}&sort=${params.sort}`, {
                body: JSON.stringify(params),
                extraHeader: {
                    tenantId: getVtxToken('tenantId')
                }
            });
        },
        statistics: (params) => {
            return request.post(`/cloud/ecgs/api/waterUsageAnalysis/statistics`, {
                body: JSON.stringify(params),
                extraHeader: {
                    tenantId: getVtxToken('tenantId')
                }
            });
        },
        exceptionAnalysis: (params) => {
            return request.get(`/cloud/ecgs/api/waterUsageAnalysis/exceptionAnalysis`, {
                body: params,
            });
        },

    };
})('');

//设备厂家
export const deviceFactory = (params) => {
    return http.get('/cloud/device/config/deviceFactory/select', {
        body: params,
    })
};

//设备型号
export const deviceModel = (params) => {
    return http.get('/cloud/device/config/deviceModel/select', {
        body: params,
    })
};

export const get = (params) => {
    return http.get('/cloud/ecgs/api/dma/device/get', {
        body: params,
    })
};

