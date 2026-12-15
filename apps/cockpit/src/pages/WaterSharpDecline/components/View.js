import React, { useState, forwardRef, useRef, useEffect } from 'react';
import { useTranslation } from '@/hooks/useTranslation';

import { VtxFormLayout, VtxModal, VtxDatePicker, VtxInput } from '@vtx/components';
import { Button, Form, Spin, message, Checkbox, Tabs, Tooltip, DatePicker, Tag } from 'antd';
import { service } from '../service';
import dayjs from 'dayjs';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Chart } from '@/components/charts';

function View(props) {
    const { t } = useTranslation();
    const { modalProps, modalContent, onCancel, rotateRun } = props;
    const { id, type, title, visible } = modalProps;
    const [detail, setDetail] = useState({})
    const [month, setMonth] = useState(undefined)
    const [waterUsageAnalysisList, setWaterUsageAnalysisList] = useState([])
    const [yearList, setYearList] = useState([])
    const [lastyearList, setLastyearList] = useState([])
    const vtxModalProps = {
        title: <VtxModal.Title text={t('waterSharpDecline.waterSharpDecline')} subtitle={title} />,
        visible: visible && type == 'view',
        destroyOnClose: true,
        // width: VtxModal.size.small,
        footer: [
            <Button onClick={onCancel}>
                {t('common.close')}
            </Button>,
        ],
        onCancel: onCancel,
    };

    useEffect(() => {
        if (visible && type == 'view') {
            setMonth(dayjs(modalContent?.analysisTime))
        }
    }, [visible, type])

    useEffect(() => {
        if (visible && month) {
            service.exceptionAnalysis({
                accountCode: modalContent?.accountCode,
                analysisMonth: dayjs(month).format('YYYY-MM'),
                analysisType: modalContent?.analysisType,
            }).then((res) => {
                if (res?.result == 0) {
                    let List = res?.data?.waterUsageAnalysisList?.map((item) => {
                        return {
                            ...item,
                            analysisTimeStr: dayjs(item?.analysisTime).format('YYYY-MM'),
                        }
                    })
                    const yearMonths = Array.from({ length: 12 }, (_, i) => `${dayjs(month).format('YYYY')}-${String(i + 1).padStart(2, '0')}`)
                    let dataList = yearMonths?.map((item) => {
                        if (List?.find((it) => it?.analysisTimeStr == item)) {
                            return {
                                ...List?.find((it) => it?.analysisTimeStr == item),
                            }
                        } else {
                            return {
                                analysisTimeStr: item
                            }
                        }

                    })
                    setYearList(dataList)
                    setDetail(res?.data || {})

                    // setDetail(res?.data || {})
                    // setWaterUsageAnalysisList(res?.data?.waterUsageAnalysisList?.map((item) => {
                    //     return {
                    //         ...item,
                    //         analysisTimeStr: dayjs(item?.analysisTime).format('YYYY-MM'),
                    //     }
                    // }))
                } else {
                    setDetail({})
                }
            })
            service.exceptionAnalysis({
                accountCode: modalContent?.accountCode,
                analysisMonth: dayjs(month).subtract(1, 'years').format('YYYY-MM'),
                analysisType: modalContent?.analysisType,
            }).then((res) => {
                if (res?.result == 0) {
                    let List = res?.data?.waterUsageAnalysisList?.map((item) => {
                        return {
                            ...item,
                            analysisTimeStr: dayjs(item?.analysisTime).format('YYYY-MM'),
                        }
                    })
                    const yearMonths = Array.from({ length: 12 }, (_, i) => `${dayjs(month).subtract(1, 'years').format('YYYY')}-${String(i + 1).padStart(2, '0')}`)
                    let dataList = yearMonths?.map((item) => {
                        if (List?.find((it) => it?.analysisTimeStr == item)) {
                            return {
                                ...List?.find((it) => it?.analysisTimeStr == item),
                            }
                        } else {
                            return {
                                analysisTimeStr: item
                            }
                        }

                    })
                    setLastyearList(dataList)
                } else {
                    setDetail({})
                }
            })
        }
    }, [month])

    useEffect(() => {
        if (lastyearList?.length || yearList?.length) {
            let List = yearList?.map((item) => {
                if (dayjs(item?.analysisTimeStr) < dayjs()) {
                    return item
                } else {
                    if (lastyearList?.find((it) => dayjs(it?.analysisTimeStr).format('MM') == dayjs(item?.analysisTimeStr).format('MM'))) {
                        return {
                            ...lastyearList?.find((it) => dayjs(it?.analysisTimeStr).format('MM') == dayjs(item?.analysisTimeStr).format('MM')),
                            analysisTimeStr: item?.analysisTimeStr,
                            samePeriodLastYearWaterUsage: lastyearList?.find((it) => dayjs(it?.analysisTimeStr).format('MM') == dayjs(item?.analysisTimeStr).format('MM'))?.currentMonthWaterUsage,
                            currentMonthWaterUsage: 0,
                        }
                    } else {
                        return item
                    }
                }
            })
            setWaterUsageAnalysisList(List)
        }
    }, [lastyearList, yearList])
    return (
        <VtxModal
            {...vtxModalProps}
        >
            <Form layout="inline">
                <VtxFormLayout mode="view" cols={3}>
                    <VtxFormLayout.FormItem label={t('efficiencyAnalysis.accountName')} >
                        {modalContent?.accountName || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('efficiencyAnalysis.accountNumber')} >
                        {modalContent?.accountCode || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('waterSharpDecline.waterStatus')}  >
                        <Tag color={'red'}>{modalContent?.analysisTypeName || '-'}</Tag>
                    </VtxFormLayout.FormItem>
                </VtxFormLayout>

            </Form>
            <Tabs >
                <Tabs.TabPane tab={t('waterSharpDecline.waterAnalysis')} key="1">
                    <div style={{ display: 'flex', justifyContent: 'end' }}>
                        <DatePicker value={month} picker='month' allowClear={false}
                            onChange={(value) => {
                                setMonth(value)
                            }}
                        />
                    </div>
                    <Form layout="inline">
                        <VtxFormLayout mode="view">
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.currentMonthWaterUsage')} >
                                {_.isNil(detail?.currentMonthWaterUsage) ? '-' : detail?.currentMonthWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.lastMonthWaterUsage')} >
                                {_.isNil(detail?.lastMonthWaterUsage) ? '-' : detail?.lastMonthWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.monthOnMonthPercentage')}  >
                                {detail?.monthOnMonthPercentage || '-'}%
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.averageThreeMonthsWaterUsage')} >
                                {_.isNil(detail?.averageThreeMonthsWaterUsage) ? '-' : detail?.averageThreeMonthsWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={<span>{t('waterSharpDecline.changePercentage')} <Tooltip title={t('waterSharpDecline.changePercentageTooltip')}>
                                <QuestionCircleOutlined />
                            </Tooltip></span>} >
                                {detail?.changePercentageFromThreeMonths || '-'}%
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.samePeriodLastYearWaterUsage')} >
                                {_.isNil(detail?.samePeriodLastYearWaterUsage) ? '-' : detail?.samePeriodLastYearWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.yearOnYearPercentage')} >
                                {detail?.yearOnYearPercentage || '-'}%
                            </VtxFormLayout.FormItem>

                        </VtxFormLayout>
                        <div style={{ height: '200px', width: '100%', }}>
                            <Chart
                                height={200}
                                yAxis={['吨']}
                                xAxis={{
                                    field: 'analysisTimeStr',
                                }}
                                unit={{ 用水量: '吨', }}
                                grid={{
                                    top: 50,
                                }}
                                series={[
                                    {
                                        type: 'bar',
                                        name: t('waterSharpDecline.samePeriodLastYearWaterUsage'),
                                        color: '#7ecf51',
                                        field: 'samePeriodLastYearWaterUsage',
                                    },
                                    {
                                        type: 'bar',
                                        name: t('waterSharpDecline.currentMonthWaterUsage'),
                                        color: '#eecb5f',
                                        field: 'currentMonthWaterUsage',
                                        itemStyle: {
                                            color: 'skyblue'
                                        },
                                        label: {
                                            show: true,
                                            position: 'top',
                                            formatter: function (params) {
                                                let res = waterUsageAnalysisList?.[params?.dataIndex]
                                                if (res.analysisTypeName === t('waterSharpDecline.waterSharpDecline')) {
                                                    return '❗';
                                                }
                                                return '';
                                            },
                                            fontSize: 16,
                                            fontWeight: 'bold',
                                            color: 'red'
                                        }
                                    },
                                ]}
                                tooltip={{
                                    formatter: function (params) {
                                        let res = waterUsageAnalysisList?.[params?.[0]?.dataIndex]
                                        return `${res?.analysisTimeStr}<br>${t('waterSharpDecline.currentMonthWaterUsage')}：${res?.currentMonthWaterUsage || '-'}吨
                                            <br>${t('waterSharpDecline.lastMonthWaterUsage')}：${res?.lastMonthWaterUsage}吨<br>${t('waterSharpDecline.monthOnMonthPercentage')}：${res?.monthOnMonthPercentage || '-'}%
                                            <br>${t('waterSharpDecline.averageThreeMonthsWaterUsage')}：${res?.averageThreeMonthsWaterUsage || '-'}吨<br>${t('waterSharpDecline.changePercentage')}：${res?.changePercentageFromThreeMonths || '-'}%
                                            <br>${t('waterSharpDecline.samePeriodLastYearWaterUsage')}：${res?.samePeriodLastYearWaterUsage || '-'}吨<br>${t('waterSharpDecline.yearOnYearPercentage')}：${res?.yearOnYearPercentage || '-'}%`
                                    },
                                }}
                                data={waterUsageAnalysisList}
                            />
                        </div>
                    </Form>
                </Tabs.TabPane>

                <Tabs.TabPane tab={t('common.basicInfo')} key="3">
                    <Form layout="inline">
                        <VtxFormLayout mode="view">
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.formName')} >
                                {detail?.formName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.formCode')} >
                                {detail?.formCode || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('inspectionMeterAnalysis.deviceCaliber')}  >
                                {detail?.dmaDeviceCommonVO?.extendMap?.caliberCode || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('efficiencyAnalysis.rangeRatio')} >
                                {detail?.dmaDeviceCommonVO?.extendMap?.rangeRatio || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('inspectionMeterAnalysis.commonFlow')}>
                                {detail?.dmaDeviceCommonVO?.extendMap?.serviceFlow || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('common.installDate')} >
                                {dayjs(detail?.dmaDeviceCommonVO?.extendMap?.installDate).format('YYYY-MM-DD') || dayjs().format('YYYY-MM-DD')}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.facilityName')} >
                                {detail?.dmaDeviceCommonVO?.facilityName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('waterSharpDecline.divisionName')} >
                                {detail?.dmaDeviceCommonVO?.divisionName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('common.manageUnit')} >
                                {detail?.dmaDeviceCommonVO?.manageUnitName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={t('common.installLocation')} >
                                {detail?.dmaDeviceCommonVO?.installAddress || '-'}
                            </VtxFormLayout.FormItem>
                        </VtxFormLayout>

                    </Form>
                </Tabs.TabPane>
            </Tabs>
        </VtxModal>
    );
}

export default View;
