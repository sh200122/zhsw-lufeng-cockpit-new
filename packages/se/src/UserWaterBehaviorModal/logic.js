import {
  resolveWaterUserPhone,
  USER_PROFILE_BASIC_INFOR_USER_IDS,
} from '../UserProfileBasicInfor/logic';

export const COCKPIT_SCREEN_CANVAS_SELECTOR = '.cockpit-screen-canvas';

export const USER_WATER_BEHAVIOR_MODAL_TITLE = '用户画像';

export function buildUserWaterBehaviorProfileContext(source = {}, options = {}) {
  const normalizedOptions = typeof options === 'string'
    ? { fallbackUserId: options }
    : options;
  const {
    waterUserCode: fallbackWaterUserCode,
    fallbackUserId,
  } = normalizedOptions;
  const user = source?.user || {};
  const resolvedUserId =
    user.id ||
    user.userId ||
    fallbackUserId ||
    USER_PROFILE_BASIC_INFOR_USER_IDS?.[0];
  const resolvedWaterUserCode = user.code || user.userCode || (
    fallbackWaterUserCode != null && fallbackWaterUserCode !== ''
      ? String(fallbackWaterUserCode)
      : fallbackUserId != null && fallbackUserId !== ''
        ? String(fallbackUserId)
        : undefined
  );

  return {
    userId: resolvedUserId != null && resolvedUserId !== ''
      ? String(resolvedUserId)
      : undefined,
    phone: resolveWaterUserPhone(user),
    waterUserCode: resolvedWaterUserCode,
  };
}

export function resolvePortalContainer(documentRef) {
  if (!documentRef) {
    return null;
  }

  return (
    documentRef.querySelector(COCKPIT_SCREEN_CANVAS_SELECTOR) || documentRef.body
  );
}
