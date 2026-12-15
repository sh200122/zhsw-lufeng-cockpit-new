import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { LayerToggle } from '@vtx/co';
import { Map as OlMap, Tools, Legend } from '@vtx/ol-map';
import ConfigLayer from './layers/ConfigLayer';
import FacilityPointLabels from './components/FacilityPointLabels';
import useGetLayerConfig from '../hooks/useGetLayerConfig';
import SeLayerControl from './LayerControl';
import LayerSearch from './LayerSearch';
import setupPopupAlarmHighlight from './setupPopupAlarmHighlight';
import setupPopupLabelHide from './setupPopupLabelHide';
import setupPopupOffset from './setupPopupOffset';
import setupFitViewScreenOffset from './setupFitViewScreenOffset';
import buildDetailModalPayload from './buildDetailModalPayload';
import MapDetailModal from './MapDetailModal';
import {
  resolveLayerControlStyle,
  resolveLayerSearchStyle,
  resolveLegendStyle,
} from './resolveMapToolStyles';
import processPrecisionMarketingLayerConfig from './processPrecisionMarketingLayerConfig';
import {
  applyLayerToggleVisibility,
  DEFAULT_LAYER_TOGGLE_STYLE,
  filterLayerToggleItems,
  resolveActiveLayers,
  resolveConfiguredLayerKeys,
  resolveLayerToggleConfig,
} from '../CSMap/utils/layerToggle';
import config from '../config';
import '@vtx/ol-map/lib/legend/style';
import '@vtx/ol-map/lib/popup/style';
import './index.less';

const prefix = 'se-map';

export const DEFAULT_MAP_CENTER = [102.084602, 25.159869];
export const DEFAULT_MAP_TK = '1adbb6e47668cb33757cd799548bf1f4';
export const DEFAULT_MAP_ZOOM = 14;

export {
  DEFAULT_LAYER_CONTROL_STYLE,
  DEFAULT_LAYER_SEARCH_STYLE,
  DEFAULT_LEGEND_STYLE,
} from './resolveMapToolStyles';
export { default as processPrecisionMarketingLayerConfig } from './processPrecisionMarketingLayerConfig';
export {
  DEFAULT_FIT_VIEW_PADDING,
  resolveFitViewPadding,
} from './setupFitViewScreenOffset';

const TOOLS_OVERLAY_STYLE = {
  position: 'absolute',
  inset: 0,
  zIndex: 10,
  pointerEvents: 'none',
  background: 'transparent',
  boxShadow: 'none',
};

const HIDDEN_TOOL = { show: false };

function pruneHiddenLayers(layers) {
  if (!Array.isArray(layers) || !layers.length) {
    return layers;
  }

  return layers.reduce((result, item) => {
    if (item.children?.length) {
      const children = pruneHiddenLayers(item.children);
      if (children.length) {
        result.push({
          ...item,
          children,
        });
      }
      return result;
    }

    if (item.show === false) {
      return result;
    }

    result.push(item);
    return result;
  }, []);
}

export default function Map(props) {
  const {
    mapCenter,
    center,
    tk = DEFAULT_MAP_TK,
    zoom = DEFAULT_MAP_ZOOM,
    height = '100%',
    width = '100%',
    dark = true,
    mapStyle = 'vec',
    baseMapStyle,
    createdMap,
    onCreatedMap,
    showTools = true,
    showLegend = true,
    showLayerToggle,
    layerToggle,
    layerToggleStyle,
    layerControl,
    layerSearch,
    /** 图层工具位置样式（`toolsStyle` 别名，向后兼容） */
    layerControlStyle,
    toolsStyle,
    /** 搜索工具位置样式；未传时与图层工具同锚点纵向排列 */
    layerSearchStyle,
    legendStyle,
    /** 图层工具挂载容器（挂到页面级节点，避免被侧栏遮挡） */
    layerControlContainer,
    layerToggleContainer,
    /** 图例挂载容器 */
    legendContainer,
    configPath,
    autoLoadLayers,
    layerData,
    processLayerConfig,
    onLayerConfigLoaded,
    activeLayers,
    onLayerToggleChange,
    showModal,
    detailModalPath = config.detailModalPath,
    enableDetailModal = true,
    /** 详情弹窗挂载容器（用于挂到页面级节点，避免被侧栏遮挡） */
    detailModalContainer,
    /** 点击 fitView 后点位相对视口中心的下移比例，0 表示不偏移 */
    fitViewScreenOffset,
    className,
    style,
    children,
    ...otherProps
  } = props;

  const shouldAutoLoad = autoLoadLayers ?? Boolean(configPath);
  const shouldFetch = shouldAutoLoad && configPath && layerData == null;

  const { layerConfig, toolsConfig } = useGetLayerConfig({
    path: configPath,
    enabled: shouldFetch,
  });

  const [layers, setLayers] = useState([]);
  const [layerToggleKeys, setLayerToggleKeys] = useState(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const [detailModal, setDetailModal] = useState(null);
  const [hiddenLabelPointId, setHiddenLabelPointId] = useState(null);
  const hiddenLabelSourceRef = useRef({ popupId: null, modalId: null });

  const recomputeHiddenLabelPointId = useCallback(() => {
    const { popupId, modalId } = hiddenLabelSourceRef.current;
    setHiddenLabelPointId(popupId || modalId);
  }, []);

  const resolvedProcessLayerConfig = useMemo(() => {
    if (processLayerConfig) {
      return processLayerConfig;
    }

    if (configPath === '/PrecisionMarketing') {
      return processPrecisionMarketingLayerConfig;
    }

    return undefined;
  }, [processLayerConfig, configPath]);

  useEffect(() => {
    if (layerData != null) {
      setLayers(Array.isArray(layerData) ? layerData : []);
      return;
    }

    const nextLayers = resolvedProcessLayerConfig
      ? resolvedProcessLayerConfig(layerConfig)
      : layerConfig;
    setLayers(Array.isArray(nextLayers) ? nextLayers : []);
    onLayerConfigLoaded?.({
      layerConfig: nextLayers,
      toolsConfig,
    });
  }, [layerData, layerConfig, resolvedProcessLayerConfig, toolsConfig, onLayerConfigLoaded]);

  const handleCreatedMap = useCallback(
    (map) => {
      const markLayer = map.getLayerByKey('__TDT_MARK');
      markLayer?.setVisible(true);
      setupPopupAlarmHighlight(map);
      setupPopupOffset(map);
      setupFitViewScreenOffset(map, fitViewScreenOffset);
      setupPopupLabelHide(map, {
        onShow: (pointId) => {
          hiddenLabelSourceRef.current.popupId = pointId;
          recomputeHiddenLabelPointId();
        },
        onHide: () => {
          hiddenLabelSourceRef.current.popupId = null;
          recomputeHiddenLabelPointId();
        },
      });
      createdMap?.(map);
      onCreatedMap?.(map);
    },
    [createdMap, onCreatedMap, recomputeHiddenLabelPointId, fitViewScreenOffset],
  );

  const mergedLayerControl = useMemo(
    () => ({
      show: true,
      ...toolsConfig?.layerControl,
      ...layerControl,
    }),
    [layerControl, toolsConfig],
  );

  const mergedLayerSearch = useMemo(
    () => ({
      show: true,
      ...toolsConfig?.layerSearch,
      ...layerSearch,
    }),
    [layerSearch, toolsConfig],
  );

  const resolvedLayerControlStyle = useMemo(
    () =>
      resolveLayerControlStyle({
        toolsConfig,
        layerControl: mergedLayerControl,
        layerControlStyle,
        toolsStyle,
        layerControlContainer,
      }),
    [toolsConfig, mergedLayerControl, layerControlStyle, toolsStyle, layerControlContainer],
  );

  const resolvedLayerSearchStyle = useMemo(
    () =>
      resolveLayerSearchStyle({
        toolsConfig,
        layerSearch: mergedLayerSearch,
        layerSearchStyle,
        layerControlStyle,
        toolsStyle,
      }),
    [toolsConfig, mergedLayerSearch, layerSearchStyle, layerControlStyle, toolsStyle],
  );

  const mergedLegendStyle = useMemo(
    () =>
      resolveLegendStyle({
        toolsConfig,
        legendStyle,
        legendContainer,
      }),
    [toolsConfig, legendStyle, legendContainer],
  );

  const layerToggleConfig = useMemo(
    () => resolveLayerToggleConfig(toolsConfig, layerToggle),
    [toolsConfig, layerToggle],
  );

  const configuredLayerKeys = useMemo(
    () => resolveConfiguredLayerKeys(activeLayers),
    [activeLayers],
  );

  const isSelectionControlled = activeLayers != null && !Array.isArray(activeLayers);

  useEffect(() => {
    if (isSelectionControlled) {
      return;
    }
    setLayerToggleKeys(configuredLayerKeys);
  }, [isSelectionControlled, configuredLayerKeys]);

  const shouldShowLayerToggle =
    (showLayerToggle ?? shouldAutoLoad) && layerToggleConfig.show !== false;

  const layerToggleItems = useMemo(
    () => filterLayerToggleItems(layerToggleConfig.items, configuredLayerKeys),
    [layerToggleConfig.items, configuredLayerKeys],
  );

  const layerToggleMountStyle = useMemo(() => {
    if (layerToggleContainer) {
      return {
        position: 'absolute',
        pointerEvents: 'auto',
        ...layerToggleConfig.style,
        ...layerToggleStyle,
      };
    }
    return {
      position: 'absolute',
      pointerEvents: 'auto',
      ...DEFAULT_LAYER_TOGGLE_STYLE,
      ...layerToggleConfig.style,
      ...layerToggleStyle,
    };
  }, [layerToggleConfig.style, layerToggleContainer, layerToggleStyle]);

  const resolvedActiveLayers = useMemo(
    () =>
      resolveActiveLayers(
        activeLayers,
        layerToggleKeys,
        layerToggleConfig.defaultActive,
        configuredLayerKeys,
      ),
    [activeLayers, layerToggleKeys, layerToggleConfig.defaultActive, configuredLayerKeys],
  );

  const visibleLayers = useMemo(() => {
    if (!shouldShowLayerToggle && activeLayers == null) {
      return layers;
    }
    return applyLayerToggleVisibility(layers, resolvedActiveLayers, {
      map: layerToggleConfig.map,
      configuredKeys: configuredLayerKeys,
    });
  }, [
    activeLayers,
    configuredLayerKeys,
    layerToggleConfig.map,
    layers,
    resolvedActiveLayers,
    shouldShowLayerToggle,
  ]);

  const renderedLayers = useMemo(() => pruneHiddenLayers(visibleLayers), [visibleLayers]);

  const handleLayerToggleChange = useCallback(
    (keys, item) => {
      const nextKeys = keys.filter((key) => configuredLayerKeys.includes(key));
      if (!isSelectionControlled) {
        setLayerToggleKeys(nextKeys);
      }
      onLayerToggleChange?.(nextKeys, item);
    },
    [configuredLayerKeys, isSelectionControlled, onLayerToggleChange],
  );

  const layerToggleElement =
    shouldShowLayerToggle && layerToggleItems.length > 0 ? (
      <LayerToggle
        className={classNames(`${prefix}__layer-toggle`, layerToggleConfig.className)}
        style={layerToggleMountStyle}
        items={layerToggleItems}
        value={resolvedActiveLayers}
        onChange={handleLayerToggleChange}
      />
    ) : null;

  const handleLegendToggle = useCallback((event) => {
    if (event.target.closest('.ol-tools-legend-content')) {
      setLegendOpen((open) => !open);
    }
  }, []);

  const handleShowModal = useCallback(
    (feature, map, type) => {
      if (showModal) {
        showModal(feature, map, type);
        return;
      }

      if (!enableDetailModal) {
        return;
      }

      const payload = buildDetailModalPayload(feature, type);
      setDetailModal({
        visible: true,
        ...payload,
      });

      const pointId = payload.id != null ? String(payload.id) : null;
      if (pointId) {
        hiddenLabelSourceRef.current.modalId = pointId;
        recomputeHiddenLabelPointId();
      }
    },
    [showModal, enableDetailModal, recomputeHiddenLabelPointId],
  );

  const handleCloseDetailModal = useCallback(() => {
    setDetailModal(null);
    hiddenLabelSourceRef.current.modalId = null;
    recomputeHiddenLabelPointId();
  }, [recomputeHiddenLabelPointId]);

  const layerControlMount =
    showTools && resolvedLayerControlStyle.layerControlProps.show !== false ? (
      <div className={`${prefix}-layer-control-mount`} style={resolvedLayerControlStyle.style}>
        {!resolvedLayerSearchStyle.useSeparateMount &&
        resolvedLayerSearchStyle.layerSearchProps.show !== false ? (
          <LayerSearch {...resolvedLayerSearchStyle.layerSearchProps} />
        ) : null}
        <SeLayerControl {...resolvedLayerControlStyle.layerControlProps} />
      </div>
    ) : null;

  const layerSearchMount =
    showTools &&
    resolvedLayerSearchStyle.useSeparateMount &&
    resolvedLayerSearchStyle.layerSearchProps.show !== false ? (
      <div className={`${prefix}-layer-search-mount`} style={resolvedLayerSearchStyle.style}>
        <LayerSearch {...resolvedLayerSearchStyle.layerSearchProps} />
      </div>
    ) : null;

  const legendElement = showLegend ? (
    <Legend
      style={mergedLegendStyle}
      className={classNames(legendOpen && `${prefix}-legend-open`)}
    />
  ) : null;

  return (
    <div className={classNames(prefix, className)} style={style} onClick={handleLegendToggle}>
      <OlMap
        // dark={dark}
        mapStyle={mapStyle}
        baseMapStyle={baseMapStyle}
        createdMap={handleCreatedMap}
        height={height}
        width={width}
        tk={tk}
        center={center ?? mapCenter ?? DEFAULT_MAP_CENTER}
        zoom={zoom}
        showModal={handleShowModal}
        {...otherProps}
      >
        {showTools ? (
          <Tools
            hideBtn
            style={TOOLS_OVERLAY_STYLE}
            layerControl={{ show: false, ...layerControl }}
            search={HIDDEN_TOOL}
            toolbox={HIDDEN_TOOL}
            view={HIDDEN_TOOL}
            baseMapSwitch={HIDDEN_TOOL}
            analysis={HIDDEN_TOOL}
            refresh={HIDDEN_TOOL}
            fullscreen={HIDDEN_TOOL}
            layer={HIDDEN_TOOL}
          >
            <>
              {layerControlMount
                ? layerControlContainer
                  ? createPortal(layerControlMount, layerControlContainer)
                  : layerControlMount
                : null}
              {layerSearchMount}
            </>
          </Tools>
        ) : null}
        {legendElement
          ? legendContainer
            ? createPortal(legendElement, legendContainer)
            : legendElement
          : null}
        {shouldAutoLoad ? <ConfigLayer data={renderedLayers} /> : null}
        {shouldAutoLoad ? (
          <FacilityPointLabels layerConfigs={renderedLayers} hiddenPointId={hiddenLabelPointId} />
        ) : null}
        {children}
      </OlMap>
      {layerToggleElement
        ? layerToggleContainer
          ? createPortal(layerToggleElement, layerToggleContainer)
          : layerToggleElement
        : null}
      {detailModal?.visible ? (
        detailModalContainer ? (
          createPortal(
            <MapDetailModal
              {...detailModal}
              path={detailModalPath}
              onClose={handleCloseDetailModal}
            />,
            detailModalContainer,
          )
        ) : (
          <MapDetailModal
            {...detailModal}
            path={detailModalPath}
            onClose={handleCloseDetailModal}
          />
        )
      ) : null}
    </div>
  );
}
