/* eslint-disable complexity */
import React, { useEffect, useState } from 'react';
import { VtxFormLayout, VtxModal } from '@vtx/components';
import { Form, Button, DatePicker, Tag } from 'antd';
import { Chart } from '@/components/charts';
import { service } from '../service';
import dayjs from 'dayjs';
import { useTranslation } from '@/hooks/useTranslation';

function View(props) {
    const { t } = useTranslation();
    const {
        info, visible, type, onClose, title,

    } = props;
    const [detail, setDetail] = useState({})
    const [month, setMonth] = useState(dayjs())
    const [chartData, setChartData] = useState([])


    const getDetail = (analysisMonth) => {
        service.view({
            accountCode: info?.accountCode,
            analysisMonth: dayjs(analysisMonth).format('YYYY-MM'),
            analysisType: info?.analysisType,
        }).then(async (res) => {
            if (res?.result == 0) {
                setDetail(res?.data || {})
                setChartData(res?.data?.meterReadings || [])
            } else {
                setDetail({})
                setChartData([])

            }
        })

    };
    useEffect(() => {
        if (info?.accountCode && visible && (type == 'view')) {
            setMonth(dayjs(info?.analysisMonth))
            getDetail(dayjs(info?.analysisMonth))
        }
    }, [info?.accountCode, visible])

    const modalProps = {
        title: <VtxModal.Title text={t('zeroTonWaterUsageAnalysis.zeroTonWaterAnalysis')} subtitle={title} />,
        destroyOnClose: true,
        width: VtxModal?.size.middle,
        onCancel: () => {
            onClose && onClose();
        },
        visible: visible && (type == 'view'),
        footer: [
            <Button key="cancel" onClick={onClose}>
                {t('common.close')}
            </Button>,
        ],
    }
    return (
        <VtxModal
            {...modalProps}
        >
            <div style={{ display: 'flex', justifyContent: 'end' }}>
                <DatePicker value={month} picker='month' allowClear={false}
                    onChange={(value) => {
                        setMonth(value)
                        getDetail(value)
                    }}
                />
            </div>
            <Form layout="inline">
                <VtxFormLayout mode="view">
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.deviceId')} >
                        {detail?.deviceCode || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.deviceName')} >
                        {detail?.deviceName || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.accountName')}  >
                        {detail?.accountName || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.accountCode')} >
                        {detail?.accountCode || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.manageUnit')} >
                        {detail?.manageUnitName || '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('common.time')} >
                        {detail?.analysisMonth ? detail?.analysisMonth : '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.currentMonthWaterUsage')} >
                        {_.isNil(detail?.currentMonthWaterUsage) ? '-' : detail?.currentMonthWaterUsage}{t('common.ton')}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.waterStatus')} >
                        {detail?.analysisTypeName ? <Tag color={detail?.analysisType == 'zero_water' ? "blue" : 'green'}>{detail?.analysisTypeName}</Tag> : '-'}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.recentThreeMonthsWaterUsageShort')} >
                        {_.isNil(detail?.recentThreeMonthsWaterUsageStr) ? '-' : detail?.recentThreeMonthsWaterUsageStr}{t('common.ton')}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.recentSixMonthsWaterUsageShort')} >
                        {_.isNil(detail?.recentSixMonthsWaterUsage) ? '-' : detail?.recentSixMonthsWaterUsage}{t('common.ton')}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.samePeriodLastYearWaterUsageShort')} >
                        {_.isNil(detail?.samePeriodLastYearWaterUsage) ? '-' : detail?.samePeriodLastYearWaterUsage}{t('common.ton')}
                    </VtxFormLayout.FormItem>
                    <VtxFormLayout.FormItem label={t('zeroTonWaterUsageAnalysis.maxMonthlyWaterUsageInYearShort')} >
                        {_.isNil(detail?.maxMonthlyWaterUsageInYear) ? '-' : detail?.maxMonthlyWaterUsageInYear}{t('common.ton')}
                    </VtxFormLayout.FormItem>


                    <div style={{ height: '200px', width: '100%', }}>
                        <Chart
                            height={200}
                            yAxis={[t('common.ton')]}
                            xAxis={{
                                field: 'monthStr',
                            }}
                            unit={{ [t('zeroTonWaterUsageAnalysis.waterUsage')]: t('common.ton'), }}
                            series={[
                                {
                                    type: 'bar',
                                    name: t('zeroTonWaterUsageAnalysis.waterUsage'),
                                    color: '#14C9C9',
                                    field: 'waterUsage',
                                },
                            ]}
                            data={chartData}
                        />
                    </div>


                </VtxFormLayout>

            </Form>

        </VtxModal>
    );
}

export default View;
