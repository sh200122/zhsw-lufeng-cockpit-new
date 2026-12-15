function resolveFeaturePointId(feature) {
  if (!feature) {
    return null;
  }

  const values = feature.values_ || feature.getProperties?.() || {};
  const id = values.facilityId || values.id || values.facility_id;

  return id != null && id !== '' ? String(id) : null;
}

function isPopupVisible(map) {
  const overlay = map?.getOverlayById?.('ol-map-popup');
  return Boolean(overlay?.getPosition?.());
}

function syncPopupLabelState(map, callbacks) {
  const { onShow, onHide } = callbacks;

  if (isPopupVisible(map)) {
    const pointId = resolveFeaturePointId(map.featureRef);
    if (pointId) {
      onShow?.(pointId);
      return;
    }
  }

  onHide?.();
}

function bindOverlayListener(map, callbacks) {
  const overlay = map.getOverlayById?.('ol-map-popup');
  if (!overlay) {
    return false;
  }

  const handlePositionChange = () => {
    syncPopupLabelState(map, callbacks);
  };

  overlay.on('change:position', handlePositionChange);
  map.__sePopupLabelHideCleanup = () => {
    overlay.un('change:position', handlePositionChange);
    if (map.__sePopupLabelHideTimer) {
      window.clearTimeout(map.__sePopupLabelHideTimer);
      map.__sePopupLabelHideTimer = null;
    }
  };

  return true;
}

export default function setupPopupLabelHide(map, callbacks = {}) {
  if (!map || map.__sePopupLabelHide) {
    return;
  }

  map.__sePopupLabelHide = true;

  const tryBind = (attempt = 0) => {
    if (bindOverlayListener(map, callbacks)) {
      return;
    }

    if (attempt < 50) {
      map.__sePopupLabelHideTimer = window.setTimeout(() => tryBind(attempt + 1), 100);
    }
  };

  tryBind();
}
