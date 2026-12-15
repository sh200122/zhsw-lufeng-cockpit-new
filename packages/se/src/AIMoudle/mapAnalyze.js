import { getMapFeatureInfoByText } from '@vtx/ol-map/lib/tools/Search';

function findFeatureOption(options = [], code) {
  if (!code) {
    return null;
  }

  const normalizedCode = String(code);

  for (const group of options) {
    for (const item of group?.options || []) {
      const label = String(item?.label ?? '');
      const value = String(item?.value ?? '');

      if (label === normalizedCode || value === normalizedCode) {
        return item;
      }
    }
  }

  return null;
}

/**
 * 按设施编码在地图上定位（对齐 BlowoutValveClosingAnalysis setCenterByCode）
 */
export async function locateFeatureOnMap(map, code) {
  if (!map || !code) {
    return null;
  }

  try {
    const options = await getMapFeatureInfoByText(map, String(code));
    const feature = findFeatureOption(options, code);

    if (!feature) {
      return null;
    }

    map.showTemplate?.(feature);
    map.fitView?.(feature);
    return feature;
  } catch (error) {
    return null;
  }
}

export function clearMapAnalyzeState(map) {
  map?.hideTemplate?.();
}
