/** ol-map 默认点位气泡 offset 为 [10, -45]，y 调大即向下移动 */
const POINT_POPUP_OFFSET = [10, -45];

function applyPopupOffset(map, offset = POINT_POPUP_OFFSET) {
  const overlay = map?.getOverlayById?.('ol-map-popup');
  if (!overlay?.getPosition?.()) {
    return;
  }

  overlay.setOffset(offset);
}

export default function setupPopupOffset(map, offset = POINT_POPUP_OFFSET) {
  if (!map || map.__sePopupOffset) {
    return;
  }

  const originalShow = map.showTemplate?.bind(map);
  if (!originalShow) {
    return;
  }

  map.__sePopupOffset = true;

  map.showTemplate = function showTemplateWithOffset(feature, options) {
    originalShow(feature, options);
    applyPopupOffset(map, offset);
  };
}
