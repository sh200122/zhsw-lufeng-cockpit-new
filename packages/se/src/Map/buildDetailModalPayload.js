import { normalizeProperties, unwrapCesiumValue } from '../CSMap/utils/adaptFeature';

export default function buildDetailModalPayload(feature, type) {
  const raw = feature?.values_ || feature?.getProperties?.() || {};
  const obj = normalizeProperties(raw);
  const {
    facilityId,
    facility_id: facilityIdSnake,
    facilityName,
    id,
    name,
    displayName,
  } = obj;

  const isDevice = String(type) === '2';
  const resolvedId = unwrapCesiumValue(
    isDevice ? id : facilityId || facilityIdSnake || id,
  );

  return {
    type: String(type || (isDevice ? '2' : '1')),
    id: resolvedId,
    title: unwrapCesiumValue(isDevice ? name : facilityName || displayName || name),
  };
}
