export const EFFICIENT_MARKETING_SECTION_HEADER_HEIGHT = 31;
export const EFFICIENT_MARKETING_FACILITY_PICKER_HEIGHT = 32;
export const EFFICIENT_MARKETING_YEAR_PICKER_WIDTH = 201;

export const EFFICIENT_MARKETING_LEFT_SECTION_TITLE = '生产端';
export const EFFICIENT_MARKETING_RIGHT_SECTION_TITLE = '输配端';
export const EFFICIENT_MARKETING_DEFAULT_FACILITY_NAME = '青羊山水厂';

export function normalizeFacilityOptions(facilities = []) {
  if (!Array.isArray(facilities)) {
    return [];
  }

  return facilities
    .map((item, index) => ({
      key: item?.id ?? item?.facilityId ?? `facility-${index}`,
      id: item?.id ?? item?.facilityId,
      name: item?.name ?? item?.facilityName ?? '',
    }))
    .filter((item) => item.name);
}

export function resolveFacilityIndex(facilities, activeFacilityId) {
  if (!Array.isArray(facilities) || !facilities.length) {
    return 0;
  }

  const matchedIndex = facilities.findIndex(
    (item) => String(item.id) === String(activeFacilityId),
  );

  return matchedIndex >= 0 ? matchedIndex : 0;
}

export function shiftFacilityIndex(index, direction, total) {
  if (!total) {
    return 0;
  }

  const offset = direction === 'prev' ? -1 : 1;
  return (index + offset + total) % total;
}
