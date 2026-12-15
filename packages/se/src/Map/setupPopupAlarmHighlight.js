const POPUP_ALARM_CLASS = 'se-map-popup-alarm';

function isAlarmPopupContext(map) {
  const feature = map?.featureRef;
  if (!feature) {
    return false;
  }

  const layer = map.getLayerByFeature?.(feature);
  const values = feature.values_ || {};
  const layerKey = String(layer?.key || layer?.id || '');

  if (values.status === 2 || values.status === '2') {
    return true;
  }

  if (layer?.params?.status === 2 || layer?.params?.status === '2') {
    return true;
  }

  if (layerKey.endsWith('_BJ')) {
    return true;
  }

  return String(values.name || '').includes('报警');
}

function syncPopupAlarmClass(map) {
  const overlay = map?.getOverlayById?.('ol-map-popup');
  const popupEl = overlay?.getElement?.()?.querySelector?.('.ol-map-popup');

  if (!popupEl) {
    return;
  }

  popupEl.classList.toggle(POPUP_ALARM_CLASS, isAlarmPopupContext(map));
}

export default function setupPopupAlarmHighlight(map) {
  if (!map || map.__sePopupAlarmHighlight) {
    return;
  }

  map.__sePopupAlarmHighlight = true;

  const overlay = map.getOverlayById?.('ol-map-popup');
  const overlayEl = overlay?.getElement?.();

  if (overlayEl) {
    const observer = new MutationObserver(() => {
      syncPopupAlarmClass(map);
    });

    observer.observe(overlayEl, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    map.__sePopupAlarmObserver = observer;
  }

  syncPopupAlarmClass(map);
}
