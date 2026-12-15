import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { Spin } from 'antd';
import { MarketingModel } from '@vtx/co';
import UserProfileBasicInfor from '../UserProfileBasicInfor';
import {
  buildUserProfileBasicInforData,
  resolveUserProfileBasicInforSource,
} from '../UserProfileBasicInfor/logic';
import UserProfileComplaintIndex from '../UserProfileComplaintIndex';
import UserWaterFeature from '../UserWaterFeature';
import UserBehaviorProfilePanel from '../UserBehaviorProfilePanel';
import UserPerformanceBehavior from '../UserPerformanceBehavior';
import { fetchUserProfileBasicInforData } from '../service/service';
import {
  buildUserWaterBehaviorProfileContext,
  resolvePortalContainer,
  USER_WATER_BEHAVIOR_MODAL_TITLE,
} from './logic';
import './index.less';

const prefix = 'se-user-water-behavior-modal';

const INITIAL_BASIC_INFO_STATE = {
  loading: true,
  data: null,
  context: null,
};

export { USER_WATER_BEHAVIOR_MODAL_TITLE } from './logic';

export default function UserWaterBehaviorModal(props = {}) {
  const {
    visible = false,
    userId,
    waterUserCode,
    onClose,
    className = '',
  } = props;
  const resolvedWaterUserCode = waterUserCode ?? userId;
  const [basicInfoState, setBasicInfoState] = useState(INITIAL_BASIC_INFO_STATE);

  useEffect(() => {
    if (!visible) {
      setBasicInfoState(INITIAL_BASIC_INFO_STATE);
      return undefined;
    }

    let cancelled = false;

    setBasicInfoState({
      loading: true,
      data: null,
      context: null,
    });

    async function loadBasicInfo() {
      try {
        const response = await fetchUserProfileBasicInforData({
          waterUserCode: resolvedWaterUserCode,
        });

        if (cancelled) {
          return;
        }

        const source = resolveUserProfileBasicInforSource(response);

        setBasicInfoState({
          loading: false,
          data: buildUserProfileBasicInforData(source),
          context: buildUserWaterBehaviorProfileContext(source, {
            waterUserCode: resolvedWaterUserCode,
            fallbackUserId: userId,
          }),
        });
      } catch (error) {
        if (cancelled) {
          return;
        }

        setBasicInfoState({
          loading: false,
          data: buildUserProfileBasicInforData({}),
          context: buildUserWaterBehaviorProfileContext({}, {
            waterUserCode: resolvedWaterUserCode,
            fallbackUserId: userId,
          }),
        });
      }
    }

    loadBasicInfo();

    return () => {
      cancelled = true;
    };
  }, [visible, userId, resolvedWaterUserCode]);

  if (!visible) {
    return null;
  }

  const { loading, data: basicInfoData, context: profileContext } = basicInfoState;
  const basicInfoReady = !loading && profileContext != null;
  const resolvedUserCode = profileContext?.waterUserCode ?? resolvedWaterUserCode;

  const modalNode = (
    <div className={classNames(`${prefix}-overlay`, className)}>
      <div
        className={`${prefix}-mask`}
        onClick={onClose}
        aria-hidden
      />
      <div className={`${prefix}-panel`}>
        <MarketingModel
          title={USER_WATER_BEHAVIOR_MODAL_TITLE}
          closable
          onClose={onClose}
          className={`${prefix}-model`}
          style={{ width: 1432, height: 680 }}
          bodyClassName={`${prefix}-body`}
        >
          {basicInfoReady ? (
            <div className={`${prefix}-layout`}>
              <div className={`${prefix}-top-row`}>
                <UserProfileBasicInfor data={basicInfoData} />
                <UserProfileComplaintIndex
                  key={profileContext?.phone || profileContext?.waterUserCode || 'complaint-index'}
                  phone={profileContext?.phone}
                  waterUserCode={profileContext?.waterUserCode}
                />
              </div>
              <div className={`${prefix}-bottom-row`}>
                <UserWaterFeature waterUserCode={resolvedUserCode} />
                <UserBehaviorProfilePanel userCode={resolvedUserCode} />
                <UserPerformanceBehavior waterUserCode={resolvedUserCode} />
              </div>
            </div>
          ) : (
            <div className={`${prefix}-loading`}>
              <Spin size="large" />
            </div>
          )}
        </MarketingModel>
      </div>
    </div>
  );

  const portalContainer =
    typeof document !== 'undefined' ? resolvePortalContainer(document) : null;

  if (portalContainer) {
    return createPortal(modalNode, portalContainer);
  }

  return modalNode;
}
