import React, { useState, forwardRef, useRef, useEffect } from 'react';

import { VtxFormLayout, VtxModal, VtxDatePicker, VtxInput } from '@vtx/components';
import { Button, Form, Spin, message, Checkbox, Tabs, Tooltip, DatePicker, Tag } from 'antd';
import { service } from '../service';
import dayjs from 'dayjs';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Chart } from '@/components/charts';
import _ from 'lodash';

function View(props) {
    const { modalProps, modalContent, onCancel, rotateRun } = props;
    const { id, type, title, visible } = modalProps;
    const [detail, setDetail] = useState({})
    const [month, setMonth] = useState(undefined)
    const [waterUsageAnalysisList, setWaterUsageAnalysisList] = useState([])
    const [nightMinFlowList, setNightMinFlowList] = useState([])

    const [yearList, setYearList] = useState([])
    const [lastyearList, setLastyearList] = useState([])

    const vtxModalProps = {
        title: <VtxModal.Title text={document?.title} subtitle={title} />,
        visible: visible && type == 'view',
        destroyOnClose: true,
        // width: VtxModal.size.small,
        footer: [
            <Button onClick={onCancel}>
                关闭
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
                    // setWaterUsageAnalysisList(dataList)
                    let students = res?.data?.nightMinFlowList || []
                    const averageScore = students.reduce((sum, student) => sum + Number(student?.value), 0) / students.length
                    setNightMinFlowList(res?.data?.nightMinFlowList?.map((item) => {
                        return {
                            ...item,
                            avg: averageScore?.toFixed(2)
                        }
                    }))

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
                    <VtxFormLayout.FormItem label={'户名'} >
                        {modalContent?.accountName || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={'户号'} >
                        {modalContent?.accountCode || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={'用水状态'}  >
                        <Tag color={'red'}>{modalContent?.analysisTypeName || '-'}</Tag>
                    </VtxFormLayout.FormItem>
                </VtxFormLayout>

            </Form>
            <Tabs >
                <Tabs.TabPane tab="用水分析" key="1">
                    <div style={{ display: 'flex', justifyContent: 'end' }}>
                        <DatePicker value={month} picker='month' allowClear={false}
                            onChange={(value) => {
                                setMonth(value)
                            }}
                        />
                    </div>
                    <Form layout="inline">
                        <VtxFormLayout mode="view">
                            <VtxFormLayout.FormItem label={'当月用水量'} >
                                {_.isNil(detail?.currentMonthWaterUsage) ? '-' : detail?.currentMonthWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'上月用水量'} >
                                {_.isNil(detail?.lastMonthWaterUsage) ? '-' : detail?.lastMonthWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'环比'}  >
                                {detail?.monthOnMonthPercentage || '-'}%
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'前三月平均用水量'} >
                                {_.isNil(detail?.averageThreeMonthsWaterUsage) ? '-' : detail?.averageThreeMonthsWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={<span>变化百分比 <Tooltip title="鼠标悬停显示提示“当月用水量与前三个月平均用水量比较得出的变化百分比。">
                                <QuestionCircleOutlined />
                            </Tooltip></span>} >
                                {detail?.changePercentageFromThreeMonths || '-'}%
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'去年同期用水量'} >
                                {_.isNil(detail?.samePeriodLastYearWaterUsage) ? '-' : detail?.samePeriodLastYearWaterUsage}吨
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'同比'} >
                                {detail?.yearOnYearPercentage || '-'}%
                            </VtxFormLayout.FormItem>
                        </VtxFormLayout>
                        <div style={{ height: '200px', width: '100%' }}>
                            <Chart
                                height={200}
                                yAxis={['吨']}
                                xAxis={{
                                    field: 'analysisTimeStr',
                                    axisLabel: {
                                        color: '#000',
                                        rotate: 45 // 旋转45度
                                    }
                                }}
                                unit={{ 用水量: '吨', }}
                                grid={{
                                    top: 50,
                                }}
                                series={[
                                    {
                                        type: 'bar',
                                        name: '去年同期用水量',
                                        color: '#7ecf51',
                                        field: 'samePeriodLastYearWaterUsage',
                                    },
                                    {
                                        type: 'bar',
                                        name: '当月用水量',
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
                                                if (res.analysisTypeName === '水量骤增') {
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
                                        return `${res?.analysisTimeStr}<br>${'当月用水量'}：${res?.currentMonthWaterUsage || '-'}吨
                                            <br>${'上月用水量'}：${res?.lastMonthWaterUsage || '-'}吨<br>${'环比'}：${res?.monthOnMonthPercentage || '-'}%
                                            <br>${'前三月平均用水量'}：${res?.averageThreeMonthsWaterUsage || '-'}吨<br>${'变化百分比'}：${res?.changePercentageFromThreeMonths || '-'}%
                                            <br>${'去年同期用水量'}：${res?.samePeriodLastYearWaterUsage || '-'}吨<br>${'同比'}：${res?.yearOnYearPercentage || '-'}%`
                                    },
                                }}
                                data={waterUsageAnalysisList}
                            />
                        </div>
                    </Form>
                </Tabs.TabPane>
                <Tabs.TabPane tab="夜间最小流量" key="2">
                    <div style={{ display: 'flex', justifyContent: 'end' }}>
                        <DatePicker value={month} picker='month' allowClear={false}
                            onChange={(value) => {
                                setMonth(value)
                            }}
                        />
                    </div>
                    <div style={{ height: '200px', width: '100%', }}>
                        <Chart
                            height={200}
                            yAxis={['m³/h']}
                            xAxis={{
                                field: 'key',
                            }}
                            unit={{ 夜间最小流量: 'm³/h', 夜间最小流量平均值: 'm³/h' }}
                            grid={{
                                left: 10,
                            }}
                            series={[
                                {
                                    type: 'bar',
                                    name: '夜间最小流量',
                                    color: '#7ecf51',
                                    field: 'value',
                                },
                                {
                                    type: 'line',
                                    name: '夜间最小流量平均值',
                                    color: '#eecb5f',
                                    field: 'avg',
                                    lineStyle: {
                                        type: 'dashed'
                                    },
                                },
                            ]}
                            // tooltip={{
                            //     formatter: function (params) {
                            //         let res = waterUsageAnalysisList?.[params?.[0]?.dataIndex]
                            //         return `${res?.analysisTimeStr}<br>${'当月用水量'}：${res?.currentMonthWaterUsage}吨
                            //                 <br>${'上月用水量'}：${res?.lastMonthWaterUsage}吨<br>${'环比'}：${res?.monthOnMonthPercentage || '-'}%
                            //                 <br>${'前三月平均用水量'}：${res?.averageThreeMonthsWaterUsage}吨<br>${'变化百分比'}：${res?.changePercentageFromThreeMonths}吨
                            //                 <br>${'去年同期用水量'}：${res?.samePeriodLastYearWaterUsage}吨<br>${'同比'}：${res?.yearOnYearPercentage || '-'}吨`
                            //     },
                            // }}
                            data={nightMinFlowList}
                        />
                    </div>
                </Tabs.TabPane>
                <Tabs.TabPane tab="基本信息" key="3">
                    <Form layout="inline">
                        <VtxFormLayout mode="view">
                            <VtxFormLayout.FormItem label={'所属表册名称'} >
                                {detail?.formName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'所属表册号'} >
                                {detail?.formCode || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'设备口径(mm)'}  >
                                {detail?.dmaDeviceCommonVO?.extendMap?.caliberCode || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'量程比'} >
                                {detail?.dmaDeviceCommonVO?.extendMap?.rangeRatio || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'常用流量（m³/h)'}>
                                {detail?.dmaDeviceCommonVO?.extendMap?.serviceFlow || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'安装日期'} >
                                {dayjs(detail?.dmaDeviceCommonVO?.extendMap?.installDate).format('YYYY-MM-DD') || dayjs().format('YYYY-MM-DD')}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'所属设施'} >
                                {detail?.dmaDeviceCommonVO?.facilityName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'行政区划'} >
                                {detail?.dmaDeviceCommonVO?.divisionName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'管理单位'} >
                                {detail?.dmaDeviceCommonVO?.manageUnitName || '-'}
                            </VtxFormLayout.FormItem>
                            <VtxFormLayout.FormItem label={'安装地址'} >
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
