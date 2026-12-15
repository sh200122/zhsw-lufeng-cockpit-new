import { Suspense, lazy, useState } from 'react';
import { createPortal } from 'react-dom';
import { MarketingModel, Wrap } from '@vtx/co';
import {
    PrecisionMarketingAIPanel,
    Userbase,
    UserWaterUsageTrends,
    WaterFeeCollection,
    WaterSalesTrend,
    WaterTotalInfo,
} from '@vtx/se';
import './index.less';

const WaterVolumeSurged = lazy(() => import('@/pages/WaterVolumeSurged'));
const WaterSharpDecline = lazy(() => import('@/pages/WaterSharpDecline'));
const ZeroTonWaterUsageAnalysis = lazy(() => import('@/pages/zeroTonWaterUsageAnalysis'));

const prefix = 'precision-marketing';
const COCKPIT_SCREEN_CANVAS_SELECTOR = '.cockpit-screen-canvas';

function resolvePortalContainer() {
    if (typeof document === 'undefined') {
        return null;
    }

    return (
        document.querySelector(COCKPIT_SCREEN_CANVAS_SELECTOR) || document.body
    );
}

export default function PrecisionMarketing() {
    const [surgeModalVisible, setSurgeModalVisible] = useState(false);
    const [declineModalVisible, setDeclineModalVisible] = useState(false);
    const [zeroTonModalVisible, setZeroTonModalVisible] = useState(false);

    const surgeModalNode = surgeModalVisible ? (
        <div className={`${prefix}-surge-modal-overlay`}>
            <div
                className={`${prefix}-surge-modal-mask`}
                onClick={() => setSurgeModalVisible(false)}
                aria-hidden
            />
            <div className={`${prefix}-surge-modal-panel`}>
                <MarketingModel
                    title="水量骤增分析"
                    closable
                    onClose={() => setSurgeModalVisible(false)}
                    className={`${prefix}-surge-modal`}
                    style={{ width: 1432, height: 622 }}
                    bodyClassName={`${prefix}-surge-modal-body`}
                >
                    <Suspense fallback={null}>
                        <WaterVolumeSurged />
                    </Suspense>
                </MarketingModel>
            </div>
        </div>
    ) : null;

    const declineModalNode = declineModalVisible ? (
        <div className={`${prefix}-surge-modal-overlay`}>
            <div
                className={`${prefix}-surge-modal-mask`}
                onClick={() => setDeclineModalVisible(false)}
                aria-hidden
            />
            <div className={`${prefix}-surge-modal-panel`}>
                <MarketingModel
                    title="水量骤减分析"
                    closable
                    onClose={() => setDeclineModalVisible(false)}
                    className={`${prefix}-surge-modal`}
                    style={{ width: 1432, height: 622 }}
                    bodyClassName={`${prefix}-surge-modal-body`}
                >
                    <Suspense fallback={null}>
                        <WaterSharpDecline />
                    </Suspense>
                </MarketingModel>
            </div>
        </div>
    ) : null;

    const zeroTonModalNode = zeroTonModalVisible ? (
        <div className={`${prefix}-surge-modal-overlay`}>
            <div
                className={`${prefix}-surge-modal-mask`}
                onClick={() => setZeroTonModalVisible(false)}
                aria-hidden
            />
            <div className={`${prefix}-surge-modal-panel`}>
                <MarketingModel
                    title="零吨用水分析"
                    closable
                    onClose={() => setZeroTonModalVisible(false)}
                    className={`${prefix}-surge-modal`}
                    style={{ width: 1432, height: 622 }}
                    bodyClassName={`${prefix}-surge-modal-body`}
                >
                    <Suspense fallback={null}>
                        <ZeroTonWaterUsageAnalysis />
                    </Suspense>
                </MarketingModel>
            </div>
        </div>
    ) : null;

    const portalContainer = resolvePortalContainer();

    return (
        <div className={prefix}>
            <div className={`${prefix}-center`}>
                <WaterTotalInfo
                    className={`${prefix}-total-info`}
                    clickableMetricKeys={['increase', 'decrease', 'zeroUse']}
                    onMetricClick={(item) => {
                        if (item.key === 'increase') {
                            setSurgeModalVisible(true);
                        }
                        if (item.key === 'decrease') {
                            setDeclineModalVisible(true);
                        }
                        if (item.key === 'zeroUse') {
                            setZeroTonModalVisible(true);
                        }
                    }}
                />
                <WaterSalesTrend className={`${prefix}-sales-trend`} />
            </div>

            <Wrap className={`${prefix}-left`} placement="left">
                <Userbase />
                <UserWaterUsageTrends />
            </Wrap>

            <Wrap className={`${prefix}-right`} placement="right">
                <WaterFeeCollection />
            </Wrap>

            <PrecisionMarketingAIPanel className={`${prefix}-ai`} />

            {portalContainer && surgeModalNode
                ? createPortal(surgeModalNode, portalContainer)
                : null}
            {portalContainer && declineModalNode
                ? createPortal(declineModalNode, portalContainer)
                : null}
            {portalContainer && zeroTonModalNode
                ? createPortal(zeroTonModalNode, portalContainer)
                : null}
        </div>
    );
}
