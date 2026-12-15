export const DEFAULT_LAYER_CONTROL_STYLE = {
  top: 10,
  left: 10,
  zIndex: 10,
};

export const DEFAULT_LAYER_SEARCH_STYLE = {
  top: 54,
  left: 10,
  zIndex: 10,
};

export const DEFAULT_LEGEND_STYLE = {
  bottom: 10,
  left: 10,
  zIndex: 10,
};

function mergePositionStyle(defaults, sources, useContainerMount) {
  const style = {
    position: 'absolute',
    ...defaults,
  };

  sources.forEach((source) => {
    if (source && typeof source === 'object') {
      Object.assign(style, source);
    }
  });

  if (useContainerMount) {
    style.pointerEvents = 'auto';
  }

  return style;
}

export function resolveLayerControlStyle(options = {}) {
  const {
    toolsConfig,
    layerControl,
    layerControlStyle,
    toolsStyle,
    layerControlContainer,
  } = options;

  const { style: layerControlPropStyle, ...restLayerControl } = layerControl || {};

  return {
    style: mergePositionStyle(
      DEFAULT_LAYER_CONTROL_STYLE,
      [
        toolsConfig?.layerControl?.style,
        layerControlPropStyle,
        layerControlStyle,
        toolsStyle,
      ],
      Boolean(layerControlContainer),
    ),
    layerControlProps: restLayerControl,
  };
}

export function resolveLayerSearchStyle(options = {}) {
  const {
    toolsConfig,
    layerSearch,
    layerSearchStyle,
    layerControlStyle,
    toolsStyle,
  } = options;

  const { style: layerSearchPropStyle, ...restLayerSearch } = layerSearch || {};

  return {
    style: mergePositionStyle(
      DEFAULT_LAYER_SEARCH_STYLE,
      [
        toolsConfig?.layerSearch?.style,
        layerSearchPropStyle,
        layerSearchStyle,
        layerControlStyle,
        toolsStyle,
      ],
      false,
    ),
    layerSearchProps: restLayerSearch,
    useSeparateMount: Boolean(
      layerSearchStyle || layerSearchPropStyle || toolsConfig?.layerSearch?.style,
    ),
  };
}

export function resolveLegendStyle(options = {}) {
  const { toolsConfig, legendStyle, legendContainer } = options;

  return mergePositionStyle(
    DEFAULT_LEGEND_STYLE,
    [toolsConfig?.legend?.style, legendStyle],
    Boolean(legendContainer),
  );
}
