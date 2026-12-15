/**
 * permissions:
 *  flowCurve: 流量曲线
 *  export: 导出 
 */
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useAntdTable } from 'ahooks';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { renderColumns } from '@/utils/renderColumn';
import { buildWaterUsageExportProps } from '@/utils/waterUsageExport';
import VtxExportAsync from '@/components/VtxExportAsyncCompat';
import http from '@/utils/request';
import {
    VtxDatagrid,
    VtxInput,
    VtxPageLayout,
    VtxSearch,
    VtxSelect,
    VtxEllipsisText,
    VtxZtreeSelect,
    VtxStatisticsColumn, VtxModal
} from '@vtx/components';
import { Button, Form, message, Tag, DatePicker, Tooltip } from 'antd';
import { service } from './service';
import { useMount } from 'ahooks';
import { getByParamTypeCode, commonService } from '@/service/commonService'
import { getUrlParam, parseTreeData, getVtxToken } from '@vtx/utils';
import { getAllSonById } from '@/utils/util'
import { QuestionCircleOutlined } from '@ant-design/icons';
import styles from './index.less';
import dayjs from 'dayjs';
import { paginationLocale, tableLocale } from '@/constants/antdLocale';

const UserWaterBehaviorModal = lazy(
    () => import('@vtx/se/UserWaterBehaviorModal'),
);
const { TableLayout, ButtonWrap } = VtxPageLayout;
const Option = VtxSelect.Option;

function getOrgTreeItems(data) {
    if (!data) return [];
    const treeData = typeof data === 'string' ? JSON.parse(data) : data;
    if (Array.isArray(treeData)) return treeData;
    if (Array.isArray(treeData?.items)) return treeData.items;
    return [];
}

function ReplaceMeterAnalysis() {
    const [form] = Form.useForm();
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);

    const [searchOrgTree, setSearchOrgTree] = useState([])
    const [dataSource, setDataSource] = useState({
        rows: [],
        total: 0,
    });
    const [searchParams, setSearchParams] = useState({});
    const [behaviorModalVisible, setBehaviorModalVisible] = useState(false);
    const [behaviorWaterUserCode, setBehaviorWaterUserCode] = useState('');
    const [statisticObj, setStatisticObj] = useState({})


    // 列表分页查询
    const getTableData = ({ current, pageSize, sorter }, formData) => {
        if (searchOrgTree?.length == 0) {
            return
        }

        let params = {
            ...formData,
            analysisMonth: formData?.analysisMonth ? dayjs(formData?.analysisMonth).format('YYYY-MM') : undefined,
            page: current - 1,
            analysisTypes: ['sudden_increase'],
            size: pageSize,
            partitionId: getUrlParam('partitionId'),
            sort:
                sorter && sorter?.order
                    ? `${sorter.field == 'recentThreeMonthsWaterUsageStr' ? 'recentThreeMonthsWaterUsage' : sorter.field},${sorter.order === 'descend' ? 'DESC' : 'ASC'}`
                    : 'monthOnMonthPercentage,DESC',
        }
        setSearchParams(params)
        statisticsRun(params)
        return service.page({
            ...params,
        }).then((res) => {
            if (res?.result == 0) {
                setDataSource(res?.data);
            } else {
                setDataSource({
                    rows: [],
                    total: 0,
                });
                message.error(res?.msg || '操作失败')
            }
        })
    };
    const { refresh, run, tableProps, params, search, loading } = useAntdTable(getTableData, {
        defaultPageSize: 10,
        form,
        manual: true,
    });
    const { submit, reset } = search;
    const { current, pageSize, total } = tableProps?.pagination;

    // 触发查询时清空列表选中项
    useEffect(() => {
        if (selectedRowKeys.length > 0) {
            setSelectedRowKeys([]);
        }
    }, [loading]);

    useMount(() => {
        getLoadOrgTreeByPermissionList()
    })
    const statisticsRun = (params) => {
        service.statistics({
            ...params,
        }).then(async (res) => {
            if (res?.result == 0) {
                setStatisticObj(res?.data || {})
            } else {
                setStatisticObj({})
            }
        })

    };
    // 公司名称
    const getLoadOrgTreeByPermissionList = () => {
        commonService.loadOrgTreeByPermission({
            parameters: JSON.stringify({
                userId: getVtxToken('userId'),
                tenantId: getVtxToken('tenantId'),
                isControlPermission: '1',
            })
        }).then(async (res) => {
            if (res?.result == 0) {
                const items = getOrgTreeItems(res?.data);
                let data = items.length
                    ? parseTreeData(items, {
                        children: 'children',
                        renderNode(node) {
                            return {
                                ...node,
                                key: node?.id,
                                selectable: node.nodeType !== 'Root',
                                chkDisabled: node.nodeType === 'Root',
                            };
                        },
                    })
                    : []
                await setSearchOrgTree(data)
                submit()
            } else {
                message.error(res?.msg)
            }
        })

    };

    const commonColumnParam = [
        ['设备ID', 'deviceCode', {
            fixed: 'left',
            width: 200,
        }],
        ['设备名称', 'deviceName', {
            fixed: 'left',
            width: 180,
        }],
        ['户名', 'accountName', {
            width: 200,
            render: (text) => {
                return text ? <VtxEllipsisText
                    lineClamp={2}
                    text={text}
                    tooltip={{ overlayStyle: { maxWidth: 600 } }}
                /> : '-'
            }
        }],
        ['户号', 'accountCode', {
            width: 200,
            render: (text) => {
                return text ? <VtxEllipsisText
                    lineClamp={2}
                    text={text}
                    tooltip={{ overlayStyle: { maxWidth: 600 } }}
                /> : '-'
            }
        }],
        ['管理单位', 'manageUnitName', {
            width: 200,
            render: (text) => {
                return <VtxEllipsisText
                    lineClamp={2}
                    text={text}
                    tooltip={{ overlayStyle: { maxWidth: 600 } }}
                />
            }
        }],
        ['时间', 'analysisTime', {
            width: 120,
            render: (text) => {
                return text ? dayjs(text).format('YYYY-MM') : '-'
            }
        }],
        [
            () => {
                return <span>用水状态 <Tooltip title="环比≥30%时或变化百分比的值≥30%时，判定为异常骤增。">
                    <QuestionCircleOutlined />
                </Tooltip></span>
            },
            'analysisTypeName',
            {
                width: 160,
                render: (text, record) => {
                    return text ? <Tag color={record?.analysisType == 'sudden_decrease' ? "blue" : 'red'}>{text}</Tag> : '-'
                }

            },
        ],
        ['当月用水量（吨）', 'currentMonthWaterUsage', {
            width: 150,
            sorter: true,
            align: 'right'
        }],
        ['上月用水量（吨）', 'lastMonthWaterUsage', {
            width: 160,
            sorter: true,
            align: 'right'
        }],
        ['环比%', 'monthOnMonthPercentage', {
            width: 140,
            align: 'right',
            sorter: true,
        }],
        ['前三月平均用水量（吨）', 'averageThreeMonthsWaterUsage', {
            width: 200,
            align: 'right',
            sorter: true,
        }],
        [
            () => {
                return <span>变化百分比（%） <Tooltip title="当月用水量与前三个月平均用水量比较得出的变化百分比。">
                    <QuestionCircleOutlined />
                </Tooltip></span>
            }, 'changePercentageFromThreeMonths', {
                width: 180,
                align: 'right',
                sorter: true,
            }],
        ['去年同期用水量（吨）', 'samePeriodLastYearWaterUsage', {
            width: 200,
            sorter: true,
            align: 'right'
        }],
        ['同比%', 'yearOnYearPercentage', {
            width: 140,
            sorter: true,
            align: 'right'
        }],
    ];

    const columnParam = [
        ...commonColumnParam,
        [
            '操作',
            'action',
            {
                fixed: 'right',
                renderButtons(text, record) {
                    return [
                        {
                            name: '用户用水行为',
                            onClick: () => {
                                setBehaviorWaterUserCode(record.accountCode || '');
                                setBehaviorModalVisible(true);
                            },
                        },
                    ];
                },
                width: 160,
            },
        ],
    ];
    const exportColumns = [
        ['设备ID', 'deviceCode',],
        ['设备名称', 'deviceName',],
        ['户名', 'accountName',],
        ['户号', 'accountCode',],
        ['管理单位', 'manageUnitName',],
        ['时间', 'analysisTime',],
        ['用水状态', 'analysisTypeName',],
        ['当月用水量（吨）', 'currentMonthWaterUsage'],
        ['上月用水量（吨）', 'lastMonthWaterUsage'],
        ['环比%', 'monthOnMonthPercentage'],
        ['前三月平均用水量（吨）', 'averageThreeMonthsWaterUsage'],
        ['变化百分比', 'changePercentageFromThreeMonths'],
        ['去年同期用水量(吨)', 'samePeriodLastYearWaterUsage'],
        ['同比%', 'yearOnYearPercentage'],
    ];

    const datagridProps = {
        ...tableProps,
        indexFixed: true,
        toolbarTilte: '水量骤增分析用于主动发现异常突增用水，助力进一步排除管道爆裂、暗漏、用水设备故障导致的非正常高用水，减少水资源和财务损失。',
        dataSource: dataSource?.rows,
        pagination: {
            ...tableProps?.pagination,
            total: dataSource?.total,
            locale: paginationLocale,
        },
        locale: tableLocale,
        columns: renderColumns(columnParam),
        startIndex: (current - 1) * pageSize + 1,
        rowSelection: {
            selectedRowKeys,
            onChange(selectedRowKeys) {
                setSelectedRowKeys(selectedRowKeys);
            },
        },
        onRefresh: refresh,
        rowKey: 'id'
    };

    const exportProps = buildWaterUsageExportProps({
        uniqueKey: 'WaterVolumeSurged',
        searchParams,
        selectedRowKeys,
        tableData: dataSource,
        exportColumns,
    });


    return (
        <div className={`${styles.page} dark`}>
            <TableLayout.Page >

            {/* 搜索 */}
            <TableLayout.Search>
                <Form form={form} >
                    <VtxSearch
                        titles={['管理单位', '时间', '户名', '户号', '设备ID', '设备名称']}
                        gridWeight={[1, 1, 1, 1, 1, 1,]}
                        onConfirm={submit}
                        onClear={reset}
                    >
                        <Form.Item name="manageUnitId"
                            getValueFromEvent={({ keys }) => {
                                return keys[0];
                            }}
                            initialValue={getUrlParam('manageUnitId')}>
                            <VtxZtreeSelect
                                style={{
                                    width: '100%',
                                }}
                                treeDefaultExpandAll
                                placeholder="管理单位"
                                data={searchOrgTree}
                                disabled={!!getUrlParam('manageUnitId')}
                                popoverProps={{ overlayClassName: 'dark-ztree-popover' }}
                            />
                        </Form.Item>
                        <Form.Item name="analysisMonth"
                            initialValue={dayjs().subtract(1, 'month')}>
                            <DatePicker
                                picker="month"
                                allowClear={false}
                                style={{ width: '100%' }}
                                popupClassName="dark-picker-dropdown"
                            />
                        </Form.Item>
                        <Form.Item name="accountNameLike">
                            <VtxInput />
                        </Form.Item>
                        <Form.Item name="accountCodeLike">
                            <VtxInput />
                        </Form.Item>
                        <Form.Item name="deviceCodeLike">
                            <VtxInput />
                        </Form.Item>
                        <Form.Item name="deviceNameLike">
                            <VtxInput />
                        </Form.Item>
                    </VtxSearch>
                </Form>
            </TableLayout.Search>

            <TableLayout.Content>
                <TableLayout.Card>
                    <VtxStatisticsColumn max={10}>
                        <VtxStatisticsColumn.Item
                            label={'异常骤增户数(个)'}
                            value={<span>
                                {statisticObj?.sudden_increase?.count || 0}
                                <span
                                    style={{ fontSize: '14px', marginLeft: '8px', color: statisticObj?.sudden_increase?.hb < 0 ? 'green' : 'red' }}
                                >较上月{statisticObj?.sudden_increase?.hb || 0}%</span>
                            </span>
                            }
                        />
                    </VtxStatisticsColumn>
                </TableLayout.Card>
                {/* 表格 */}
                <TableLayout.Table top={120}>
                    <VtxDatagrid
                        {...datagridProps}
                        buttonGroup={
                            <ButtonWrap>
                                {<VtxExportAsync  {...exportProps} />}
                            </ButtonWrap>
                        }
                    />
                </TableLayout.Table>
            </TableLayout.Content>


        </TableLayout.Page>
            {behaviorModalVisible ? (
                <Suspense fallback={null}>
                    <UserWaterBehaviorModal
                        visible={behaviorModalVisible}
                        waterUserCode={behaviorWaterUserCode}
                        onClose={() => setBehaviorModalVisible(false)}
                    />
                </Suspense>
            ) : null}
        </div>
    );
}

export default ReplaceMeterAnalysis;
