import http from '@/utils/request';
import { getOperationLog } from '@/utils/util';

export const service = (function (url) {
    return {
        // 表格查询
        page: params => {
            return http.post(`${url}/page?sort=${params?.sort}&page=${params?.page}&size=${params?.size}`, {
                body: JSON.stringify(params),
            });
        },

        // 用水分析 查看
        view: params => {
            return http.get(`${url}/waterUsageAnalysis`, {
                body: params,
            });
        },
        // 统计
        statistics: params => {
            return http.post(`${url}/statistics`, {
                body: JSON.stringify(params),
            });
        },
    };
})('/cloud/ecgs/api/waterUsageAnalysis');

