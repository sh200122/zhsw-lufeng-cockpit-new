function resolveStatusImageKey(properties = {}) {
  const factor = properties.factorValues?.[0];
  const alarm =
    properties.onAlarm ||
    factor?.onAlarm ||
    properties.alarm ||
    [1, 2, 4].includes(Number(properties.status));

  if (alarm) {
    return 'alarm';
  }

  if (properties.realStatus != null && String(properties.realStatus).toLowerCase() !== 'online') {
    return 'offline';
  }

  return 'online';
}

export function resolveMarkerImageUrl(image, properties = {}) {
  if (!image) {
    return null;
  }

  if (typeof image === 'string') {
    return image;
  }

  if (typeof image === 'object') {
    const statusKey = resolveStatusImageKey(properties);
    const statusImage =
      image[statusKey] ||
      (statusKey === 'alarm' ? image.alarmImage || image['2'] || image[2] : null) ||
      (statusKey === 'offline' ? image.offlineImage || image['0'] || image[0] : null) ||
      image.onlineImage ||
      image['1'] ||
      image[1];

    if (typeof statusImage === 'string') {
      return statusImage;
    }

    if (typeof image.default === 'string') {
      return image.default;
    }
  }

  return null;
}

export function buildMarkerImageStyle(styleOption = {}, properties = {}) {
  const image = resolveMarkerImageUrl(styleOption.image, properties);

  if (!image) {
    return null;
  }

  return {
    type: 'Marker',
    style: {
      image,
      scale: styleOption.scale ?? 1,
      anchor: styleOption.anchor ?? [0.5, 1],
    },
  };
}
