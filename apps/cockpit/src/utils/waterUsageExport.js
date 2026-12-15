import pickBy from 'lodash/pickBy';
import { renderColumnParam } from '@/utils/renderColumn';

const WATER_USAGE_EXPORT_ENDPOINTS = {
    requestExportUrl: '/cloud/ecgs/api/waterUsageAnalysis/reportExport',
    checkResultUrl: '/cloud/ecgs/export/info/findOne',
    downFileUrl: '/cloud/ecgs/export/info/downloadTempFile',
};

/** VtxExportAsync 依赖 tableData 为行数组（需 length / map）。 */
export function normalizeExportTableData(tableData) {
    if (Array.isArray(tableData)) {
        return tableData;
    }
    return tableData?.rows || [];
}

function normalizeExportColumns(exportColumns) {
    return JSON.parse(renderColumnParam(exportColumns)).map(col => ({
        title: col.title,
        key: col.field || col.key,
        type: col.type,
    }));
}

export function buildWaterUsageExportProps({
    uniqueKey,
    title = document.title,
    searchParams = {},
    selectedRowKeys = [],
    tableData,
    exportColumns,
}) {
    const columns = normalizeExportColumns(exportColumns);
    return {
        title,
        uniqueKey,
        params: {
            ...pickBy({
                ...searchParams,
                size: undefined,
                page: undefined,
            }),
        },
        selectedRowKeys,
        tableData: normalizeExportTableData(tableData),
        columns,
        allColumns: columns,
        ...WATER_USAGE_EXPORT_ENDPOINTS,
        downloadInNewTab: true,
    };
}
