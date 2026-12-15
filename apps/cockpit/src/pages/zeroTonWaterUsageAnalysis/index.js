import React, { Suspense, lazy, useState, useEffect } from 'react';
import {
    VtxDatagrid,
    VtxPageLayout,
    VtxSearch,
    VtxStatisticsColumn,
    VtxEllipsisText,
    VtxZtreeSelect,
    VtxInput,
    VtxSelect,
} from '@vtx/components';
import { Tooltip, Form, DatePicker, Tag } from 'antd';
import { useAntdTable, useMount } from 'ahooks';
import { renderColumns } from '@/utils/renderColumn';
import { buildWaterUsageExportProps } from '@/utils/waterUsageExport';
import VtxExportAsync from '@/components/VtxExportAsyncCompat';
import { getVtxToken, parseTreeData, getUrlParam } from '@vtx/utils';
import { service } from './service';
import dayjs from 'dayjs';
import { commonService } from '@/service/commonService';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { useTranslation } from '@/hooks/useTranslation';
import styles from './index.less';
import { paginationLocale, tableLocale } from '@/constants/antdLocale';

const UserWaterBehaviorModal = lazy(
    () => import('@vtx/se/UserWaterBehaviorModal'),
);
const { TableLayout, ButtonWrap } = VtxPageLayout;
const Option = VtxSelect.Option;

const ZeroTonWaterUsageAnalysis = ({ route }) => {
    const { t } = useTranslation();
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);
    const [form] = Form.useForm();
    const [behaviorModalVisible, setBehaviorModalVisible] = useState(false);
    const [behaviorWaterUserCode, setBehaviorWaterUserCode] = useState('');
    const [statisticObj, setStatisticObj] = useState({})
    const [searchParams, setSearchParams] = useState({});
    const [useWaterType, setUseWaterType] = useState([{ name: t('zeroTonWaterUsageAnalysis.zeroWater'), code: 'zero_water' }, { name: t('zeroTonWaterUsageAnalysis.currentMonthZeroWater'), code: 'current_month_zero_water' }]); //用水状态
    const [searchOrgTree, setSearchOrgTree] = useState([])

    // 列表分页查询
    const getTableData = ({ current, pageSize, sorter }, formData) => {
        console.log('sorter', sorter)
        let params = {
            ...formData,
            analysisMonth: formData?.analysisMonth ? dayjs(formData?.analysisMonth).format('YYYY-MM') : undefined,
            page: current - 1,
            size: pageSize,
            analysisTypes: ["zero_water", "current_month_zero_water"],
            partitionId: getUrlParam('partitionId'),
            sort:
                sorter && sorter?.order
                    ? `${sorter.field == 'recentThreeMonthsWaterUsageStr' ? 'recentThreeMonthsWaterUsage'
                        : sorter.field == 'analysisMonth' ? 'analysisTime'
                            : sorter.field},${sorter.order === 'descend' ? 'DESC' : 'ASC'}`
                    : '',
        }
        delete params?.formNames
        setSearchParams(params)
        statisticsRun(params)
        return service.page({
            ...params,
        }).then(res => ({
            total: res?.data?.total,
            list: res?.data?.rows.map(item => {
                return {
                    ...item,
                    key: item.id,
                };
            }),
        }));
    };
    const { refresh, run, params, tableProps, search, loading } = useAntdTable(getTableData, {
        defaultPageSize: 10,
        form,
    });
    const { submit, reset } = search;

    // 触发查询时清空列表选中项
    useEffect(() => {
        if (selectedRowKeys.length > 0) {
            setSelectedRowKeys([]);
        }
    }, [loading]);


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

    const getOrgTreeByPermission = async () => {
        const res = await commonService.loadOrgTreeByPermission({
            userId: getVtxToken('userId'),
            tenantId: getVtxToken('tenantId'),
            isControlPermission: '1',
        });
        let tree = [];
        if (res?.result === 0 && res?.data) {
            tree = parseTreeData(JSON.parse(res?.data).items, {
                children: 'children',
                renderNode(node) {
                    const { id, ...rest } = node;
                    return {
                        ...rest,
                        key: id,
                        selectable: node.nodeType !== 'Root',
                        chkDisabled: node.nodeType === 'Root',
                    };
                },
            })
        }
        console.log('tree', tree)
        setSearchOrgTree(tree)

    };
    useMount(() => {
        getOrgTreeByPermission()
    })

    // 表格列
    const columns = [
        [t('zeroTonWaterUsageAnalysis.deviceId'), 'deviceCode', {
            fixed: 'left',
            width: 180,
        }],
        [t('zeroTonWaterUsageAnalysis.deviceName'), 'deviceName', {
            fixed: 'left',
            width: 180,
            render: (text) => {
                return text ? <VtxEllipsisText
                    lineClamp={2}
                    text={text || '-'}
                    tooltip={{ overlayStyle: { maxWidth: 600 } }}
                /> : '-'
            }
        }],
        [t('zeroTonWaterUsageAnalysis.accountName'), 'accountName', {
            width: 200,
            render: (text) => {
                return text ? <VtxEllipsisText
                    lineClamp={2}
                    text={text || '-'}
                    tooltip={{ overlayStyle: { maxWidth: 600 } }}
                /> : '-'
            }
        }
        ],
        [t('zeroTonWaterUsageAnalysis.accountCode'), 'accountCode', {
            width: 140,
            render: (text) => {
                return text ? <VtxEllipsisText
                    lineClamp={2}
                    text={text || '-'}
                    tooltip={{ overlayStyle: { maxWidth: 600 } }}
                /> : '-'
            }
        }
        ],
        [t('zeroTonWaterUsageAnalysis.manageUnit'), 'manageUnitName', {
            width: 140,
            render: (text) => {
                return text ? <VtxEllipsisText
                    lineClamp={2}
                    text={text || '-'}
                    tooltip={{ overlayStyle: { maxWidth: 600 } }}
                /> : '-'
            }
        }
        ],
        [t('common.time'), 'analysisMonth', {
            width: 180,
            sorter: true,
        }],
        [() => {
            return <span>{t('zeroTonWaterUsageAnalysis.waterStatus')} <Tooltip title={t('zeroTonWaterUsageAnalysis.waterStatusTooltip')}>
                <QuestionCircleOutlined />
            </Tooltip></span>
        },
            'analysisTypeName', {
            width: 140,
            render: (text, record) => {
                return text ? <Tag color={record?.analysisType == 'zero_water' ? "blue" : 'green'}>{text}</Tag> : '-'
            }
        }],
        [t('zeroTonWaterUsageAnalysis.currentMonthWaterUsage'), 'currentMonthWaterUsage', {
            width: 160,
            sorter: true,
            align: 'right'
        }],
        [
            () => {
                return <span>{t('zeroTonWaterUsageAnalysis.recentThreeMonthsWaterUsage')} <Tooltip title={t('zeroTonWaterUsageAnalysis.excludingCurrentMonth')}>
                    <QuestionCircleOutlined />
                </Tooltip></span>
            },
            'recentThreeMonthsWaterUsageStr', {
                width: 200,
                sorter: true,
                align: 'right'
            }],
        [
            () => {
                return <span>{t('zeroTonWaterUsageAnalysis.recentSixMonthsWaterUsage')} <Tooltip title={t('zeroTonWaterUsageAnalysis.excludingCurrentMonth')}>
                    <QuestionCircleOutlined />
                </Tooltip></span>
            },
            'recentSixMonthsWaterUsage', {
                width: 180,
                sorter: true,
                align: 'right'
            }],
        [t('zeroTonWaterUsageAnalysis.samePeriodLastYearWaterUsage'),
            'samePeriodLastYearWaterUsage', {
                width: 180,
                sorter: true,
                align: 'right'
            }],
        [
            () => {
                return <span>{t('zeroTonWaterUsageAnalysis.maxMonthlyWaterUsageInYear')} <Tooltip title={t('zeroTonWaterUsageAnalysis.excludingCurrentMonth')}>
                    <QuestionCircleOutlined />
                </Tooltip></span>
            },
            'maxMonthlyWaterUsageInYear', {
                width: 250,
                sorter: true,
                align: 'right'
            }],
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
        [t('zeroTonWaterUsageAnalysis.deviceId'), 'deviceCode',],
        [t('zeroTonWaterUsageAnalysis.deviceName'), 'deviceName',],
        [t('zeroTonWaterUsageAnalysis.accountName'), 'accountName',],
        [t('zeroTonWaterUsageAnalysis.accountCode'), 'accountCode',],
        [t('zeroTonWaterUsageAnalysis.manageUnit'), 'manageUnitName',],
        [t('common.time'), 'analysisMonth',],
        [t('zeroTonWaterUsageAnalysis.waterStatus'), 'analysisTypeName',],
        [t('zeroTonWaterUsageAnalysis.currentMonthWaterUsage'), 'currentMonthWaterUsage'],
        [t('zeroTonWaterUsageAnalysis.recentThreeMonthsWaterUsage'), 'recentThreeMonthsWaterUsageStr',],
        [t('zeroTonWaterUsageAnalysis.recentSixMonthsWaterUsage'), 'recentSixMonthsWaterUsage',],
        [t('zeroTonWaterUsageAnalysis.samePeriodLastYearWaterUsage'), 'samePeriodLastYearWaterUsage'],
        [t('zeroTonWaterUsageAnalysis.maxMonthlyWaterUsageInYear'), 'maxMonthlyWaterUsageInYear'],
    ];

    const { current, pageSize, total } = tableProps?.pagination;
    const datagridProps = {
        ...tableProps,
        toolbarTilte: t('zeroTonWaterUsageAnalysis.toolbarTitle'),
        columns: renderColumns(columns),
        startIndex: (current - 1) * pageSize + 1,
        indexFixed: true,
        locale: tableLocale,
        pagination: {
            ...tableProps?.pagination,
            locale: paginationLocale,
        },
        rowSelection: {
            selectedRowKeys,
            onChange(selectedRowKeys, selectedRows) {
                console.log('selectedRows', selectedRows)
                setSelectedRowKeys(selectedRowKeys);
            },
        },
        onRowSelectionClear: () => {
            setSelectedRowKeys([])
        },
        onRefresh: refresh,
        rowKey: 'id',
    };

    const exportProps = buildWaterUsageExportProps({
        uniqueKey: 'zeroTonWaterUsageAnalysis',
        searchParams,
        selectedRowKeys,
        tableData: tableProps?.dataSource,
        exportColumns,
    });

    return (
        <div className={`${styles.page} dark`}>
            <TableLayout.Page>
                {/* 搜索 */}
                <TableLayout.Search>
                    <Form form={form}>
                        <VtxSearch
                            titles={[t('zeroTonWaterUsageAnalysis.deviceId'), t('zeroTonWaterUsageAnalysis.deviceName'), t('common.time'), t('zeroTonWaterUsageAnalysis.waterStatus'), t('zeroTonWaterUsageAnalysis.manageUnit'), t('zeroTonWaterUsageAnalysis.accountName'), t('zeroTonWaterUsageAnalysis.accountCode')]}
                            gridWeight={[1, 1, 1, 1, 1, 1, 1]}
                            onConfirm={submit}
                            onClear={reset}
                        >
                            <Form.Item name="deviceCodeLike">
                                <VtxInput />
                            </Form.Item>
                            <Form.Item name="deviceNameLike">
                                <VtxInput />
                            </Form.Item>
                            <Form.Item
                                name="analysisMonth"
                                initialValue={dayjs().subtract(1, 'month')}
                            >
                                <DatePicker
                                    picker="month"
                                    allowClear={false}
                                    style={{ width: '100%' }}
                                    popupClassName="dark-picker-dropdown"
                                />
                            </Form.Item>
                            <Form.Item name="analysisType">
                                <VtxSelect
                                    placeholder={t('common.pleaseSelect')}
                                    popupClassName="dark-select-dropdown"
                                >
                                    {useWaterType?.map((it) => (
                                        <Option key={it.code} value={it.code}>
                                            {it.name}
                                        </Option>
                                    ))}
                                </VtxSelect>
                            </Form.Item>
                            <Form.Item
                                name="manageUnitId"
                                getValueFromEvent={({ keys }) => keys[0]}
                            >
                                <VtxZtreeSelect
                                    style={{ width: '100%' }}
                                    treeDefaultExpandAll
                                    data={searchOrgTree}
                                    placeholder={t('common.pleaseSelect')}
                                    popoverProps={{ overlayClassName: 'dark-ztree-popover' }}
                                />
                            </Form.Item>
                            <Form.Item name="accountNameLike">
                                <VtxInput />
                            </Form.Item>
                            <Form.Item name="accountCodeLike">
                                <VtxInput />
                            </Form.Item>
                        </VtxSearch>
                    </Form>
                </TableLayout.Search>
                <TableLayout.Content>
                    <TableLayout.Card>
                        <VtxStatisticsColumn max={10}>
                            <VtxStatisticsColumn.Item
                                label={t('zeroTonWaterUsageAnalysis.zeroWaterAccountCount')}
                                value={
                                    <span>
                                        {statisticObj?.zero_water?.count || 0}
                                        <span
                                            style={{
                                                fontSize: '14px',
                                                marginLeft: '8px',
                                                color: statisticObj?.zero_water?.hb < 0 ? 'green' : 'red',
                                            }}
                                        >
                                            {t('zeroTonWaterUsageAnalysis.compareLastMonth', {
                                                value: statisticObj?.zero_water?.hb > 0 ? '+' : '',
                                                hb: _.isNil(statisticObj?.zero_water?.hb)
                                                    ? '-'
                                                    : statisticObj?.zero_water?.hb,
                                            })}
                                        </span>
                                    </span>
                                }
                            />
                            <VtxStatisticsColumn.Item
                                label={t('zeroTonWaterUsageAnalysis.currentMonthZeroAccountCount')}
                                value={
                                    <span>
                                        {statisticObj?.current_month_zero_water?.count || 0}
                                        <span
                                            style={{
                                                fontSize: '14px',
                                                marginLeft: '8px',
                                                color:
                                                    statisticObj?.current_month_zero_water?.hb < 0
                                                        ? 'green'
                                                        : 'red',
                                            }}
                                        >
                                            {t('zeroTonWaterUsageAnalysis.compareLastMonth', {
                                                value:
                                                    statisticObj?.current_month_zero_water?.hb > 0
                                                        ? '+'
                                                        : '',
                                                hb: _.isNil(statisticObj?.current_month_zero_water?.hb)
                                                    ? '-'
                                                    : statisticObj?.current_month_zero_water?.hb,
                                            })}
                                        </span>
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
                                    <VtxExportAsync {...exportProps} />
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

export default ZeroTonWaterUsageAnalysis