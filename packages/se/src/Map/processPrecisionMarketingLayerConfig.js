import YYSLayer from './assets/YYSLayer.png';
import YYSlegend from './assets/YYSlegend.png';
import {
  isBusinessHallFacilityApi,
  isBusinessHallLayerConfig,
} from './utils/businessHallFacility';
import { DEFAULT_BUSINESS_HALL_POPUP_FIELDS, resolveBusinessHallPopupFields } from './components/BusinessHallPopupTemplate';

const ASSET_MAP = {
  'YYSLayer.png': YYSLayer,
  YYSLayer,
  'YYSlegend.png': YYSlegend,
  YYSlegend,
};

function resolveAsset(value) {
  if (!value) {
    return value;
  }

  if (typeof value === 'string') {
    const fileName = value.split('/').pop();
    return ASSET_MAP[fileName] || ASSET_MAP[value] || value;
  }

  if (typeof value === 'object' && typeof value.default === 'string') {
    return value.default;
  }

  return value;
}

function shouldEnablePointLabel(item = {}) {
  if (
    item.type === 'FacilityLayer' ||
    item.type === 'CustomFeatureLayer' ||
    item.type === 'FeatureLayer'
  ) {
    return true;
  }

  const image = item.styleOption?.image;
  return typeof image === 'string' && /YYS/i.test(image);
}

function isBusinessHallLayer(item = {}) {
  return (
    isBusinessHallLayerConfig(item) ||
    isBusinessHallFacilityApi(item.url) ||
    /YYS/i.test(item.id || item.key || '')
  );
}

function processLayerItem(item) {
  if (!item || typeof item !== 'object') {
    return item;
  }

  const next = { ...item };

  if (next.children?.length) {
    next.children = next.children.map(processLayerItem);
  }

  const styleOption = { ...(next.styleOption || {}) };

  if (styleOption.image) {
    styleOption.image = resolveAsset(styleOption.image);
  }

  if (isBusinessHallLayer(next)) {
    next.normalizeBusinessHall = next.normalizeBusinessHall ?? true;
    next.labelField = next.labelField || 'name';
    next.valueField = next.valueField || 'id';
    // showNameLabel 仅关闭 ol-map 原生文字；DOM 标签（FacilityPointLabels）默认开启
    next.showLabel = next.showLabel ?? true;
    styleOption.showLabel = styleOption.showLabel ?? true;
    styleOption.color = styleOption.color || '#fda839';
    next.labelVariant = next.labelVariant || 'alarm';

    if (!styleOption.image) {
      styleOption.image = resolveAsset(YYSLayer) || YYSLayer;
    }

    const userPopup = next.popup || {};
    const hasCustomFields =
      userPopup.fields?.length > 0 || userPopup.detail?.fields?.length > 0;
    const { fields: detailFields, ...detailRest } = userPopup.detail || {};

    next.popup = {
      detail: { show: true, ...detailRest },
      ...userPopup,
      fields: hasCustomFields
        ? resolveBusinessHallPopupFields(userPopup)
        : DEFAULT_BUSINESS_HALL_POPUP_FIELDS,
    };
  } else if (shouldEnablePointLabel(next)) {
    next.showLabel = next.showLabel ?? true;
    next.normalizeBusinessHall = next.normalizeBusinessHall ?? Boolean(next.url);
    next.labelField = next.labelField || 'name';
    next.valueField = next.valueField || 'id';
    styleOption.showLabel = styleOption.showLabel ?? true;
    styleOption.color = styleOption.color || '#fda839';
    next.labelVariant = next.labelVariant || 'alarm';
  }

  if (next.legend) {
    next.legend = {
      ...next.legend,
      image: resolveAsset(next.legend.image) || next.legend.image || YYSlegend,
    };
  }

  next.styleOption = styleOption;
  return next;
}

export default function processPrecisionMarketingLayerConfig(layerConfig = []) {
  return Array.isArray(layerConfig) ? layerConfig.map(processLayerItem) : layerConfig;
}
