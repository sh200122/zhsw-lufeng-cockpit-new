import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { LayerToggle } from '@vtx/co';
import { Map as CsMap } from '@vtx/cs-map';
import { Color, ScreenSpaceEventType } from 'cesium';
import useGetLayerConfig from '../hooks/useGetLayerConfig';
import buildDetailModalPayload from '../Map/buildDetailModalPayload';
import MapDetailModal from '../Map/MapDetailModal';
import config from '../config';
import ConfigLayer from './layers/ConfigLayer';
import { setup3DView, teardown3DView } from './layers/setup3DView';
import {
  CLICK_FIT_VIEW_HEIGHT,
  CLICK_FIT_VIEW_SCREEN_OFFSET,
  DEFAULT_CENTER,
  DEFAULT_TK,
  CAMERA_3D,
  INTRO_FLY,
  DEFAULT_BASE_MAP_STYLE,
  INTRO_BASE_MAP_STYLE,
  TERRAIN_BOUNDS,
  MAP_BG_ASPECT,
} from './config';
import {
  captureCameraView,
  computeBoundsWithAspect,
  fitViewToBounds,
  flyTo3D,
  flyToEntityWithScreenOffset,
  restoreCameraView,
  showBaseImagery,
  snapCameraToBoundsOffset,
} from './utils/cesiumHelpers';
import PressureMonitorLabels from './components/PressureMonitorLabels';
import FacilityMapDotLabels from './components/FacilityMapDotLabels';
import WaterPlantLabels from './components/WaterPlantLabels';
import WaterPlantRipples from './components/WaterPlantRipples';
import AreaLayer from './layers/AreaLayer';
import { getFeatureProperties, resolveFacilityPointId } from './utils/adaptFeature';
import { resolveMonitorPointId } from './utils/pressureMonitor';
import {
  applyLayerToggleVisibility,
  applyLayerLabelVisibility,
  DEFAULT_LAYER_TOGGLE_STYLE,
  filterLayerToggleItems,
  resolveActiveLayers,
  resolveAreaLayerVisible,
  resolveConfiguredLayerKeys,
  resolveLayerToggleConfig,
} from './utils/layerToggle';
import { FACILITY_MAP_DOT_TOGGLE_KEYS } from './utils/facilityMapDot';
import { patchRealtimeDeviceLayers } from './utils/deviceValues';
import '@vtx/cs-map/lib/popup/style';
import '@vtx/ol-map/lib/popup/style';
import './index.less';

const prefix = 'se-cs-map';

function resolveCamera(camera) {
  return { ...CAMERA_3D, ...camera };
}

function resolveIntroFly(introFly) {
  if (introFly === false) {
    return { ...INTRO_FLY, enabled: false, duration: 0 };
  }
  if (introFly == null || introFly === true) {
    return { ...INTRO_FLY, enabled: INTRO_FLY.enabled !== false };
  }
  return {
    ...INTRO_FLY,
    enabled: introFly.enabled !== false,
    ...introFly,
  };
}

function applyDashboardSceneStyle(viewer) {
  const { scene } = viewer;
  scene.sun.show = false;
  scene.moon.show = false;
  scene.skyBox.show = false;
  scene.skyAtmosphere.show = false;
  scene.globe.showGroundAtmosphere = false;
  scene.fog.enabled = false;
  scene.globe.depthTestAgainstTerrain = false;
  scene.globe.baseColor = Color.fromCssColorString('#14161F');
}

function applyIntroGlobeStyle(viewer) {
  const { scene } = viewer;
  scene.sun.show = false;
  scene.moon.show = false;
  scene.skyBox.show = true;
  scene.skyAtmosphere.show = true;
  scene.globe.showGroundAtmosphere = true;
  scene.fog.enabled = false;
  scene.globe.depthTestAgainstTerrain = false;
  scene.globe.baseColor = Color.fromCssColorString('#14161F');
  showBaseImagery(viewer);
}

function resolveMapCenter(center, cameraHeight) {
  const [lng, lat, alt] = center;
  return [lng, lat, alt ?? cameraHeight];
}

/**
 * 禄丰供水 3D 调度地图（Cesium + Figma 多层影像 + 配置化图层）
 */
export default function CSMap(props) {
  const {
    center = DEFAULT_CENTER,
    tk = DEFAULT_TK,
    height = '100%',
    width = '100%',
    className,
    style,
    createdMap,
    onCreatedMap,
    disableZoom = false,
    camera,
    fitBounds = true,
    viewBounds = TERRAIN_BOUNDS,
    regionRotation,
    regionTileMetaUrl,
    configPath,
    autoLoadLayers,
    layerData,
    processLayerConfig,
    onLayerConfigLoaded,
    showModal,
    detailModalPath = config.detailModalPath,
    enableDetailModal = true,
    rotatingRing,
    showLayerToggle,
    layerToggle,
    layerToggleStyle,
    /** 点击设施时是否自动 flyTo 居中（cs-map autoView） */
    autoView = true,
    /** 点击设施居中时的相机高度（米），越大视角越远 */
    fitViewHeight = CLICK_FIT_VIEW_HEIGHT,
    /** 点击设施 flyTo 后屏幕下移比例，使设施点略偏下 */
    fitViewScreenOffset = CLICK_FIT_VIEW_SCREEN_OFFSET,
    /** 图层选择挂载容器（用于挂到页面级节点，避免被侧栏遮挡） */
    layerToggleContainer,
    /** 详情弹窗挂载容器（用于挂到页面级节点，避免被侧栏遮挡） */
    detailModalContainer,
    /** 控制供水厂/泵站/管网/压力监测点/一/二/三级片区等展示，见 BUSINESS_LAYER_KEYS */
    activeLayers,
    /** 是否在 pressure / 主控 / 水厂 / facilityMapDot 等 DOM 标注 */
    showPressureLabels = true,
    /** 是否在水厂图标上方展示实时压力标注 */
    showWaterPlantPressureLabels = true,
    /** 是否在 facilityMapDot 图层上方展示瞬时出水量标注 */
    showFacilityMapDotFlowLabels = true,
    /** 是否展示地图标签（false 时关闭全部标注，含片区标签与图层自带 label） */
    showLabels = true,
    /** 是否展示一级 DMA 片区边界 */
    showAreaLayer = true,
    /** 入场飞入动画，false 关闭，对象可覆盖 height/duration */
    introFly,
    onLayerToggleChange,
    /** 点击设施点位时回调，参数为 facilityId */
    onFacilityClick,
    children,
    ...otherProps
  } = props;

  const mapRef = useRef(null);
  const popupCameraSnapshotRef = useRef(null);
  const containerRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [layers, setLayers] = useState([]);
  const [layerToggleKeys, setLayerToggleKeys] = useState(null);
  const [detailModal, setDetailModal] = useState(null);
  const [hiddenLabelPointId, setHiddenLabelPointId] = useState(null);
  const detailModalRef = useRef(null);
  detailModalRef.current = detailModal;
  const onFacilityClickRef = useRef(onFacilityClick);
  onFacilityClickRef.current = onFacilityClick;

  const cameraOptions = useMemo(() => resolveCamera(camera), [camera]);
  const introFlyOptions = useMemo(() => resolveIntroFly(introFly), [introFly]);
  const introFlyEnabled = introFlyOptions.enabled && introFlyOptions.duration > 0;
  const aspectViewBounds = useMemo(
    () => computeBoundsWithAspect(viewBounds, MAP_BG_ASPECT),
    [viewBounds],
  );
  const csMapCenter = useMemo(() => {
    if (!introFlyEnabled) {
      return resolveMapCenter(center, cameraOptions.height);
    }
    const [west, south, east, north] = aspectViewBounds;
    return [
      (west + east) / 2,
      (south + north) / 2,
      introFlyOptions.height,
    ];
  }, [center, aspectViewBounds, cameraOptions.height, introFlyEnabled, introFlyOptions.height]);
  const csMapDefaultView = useMemo(
    () => ({
      pitch: cameraOptions.pitch,
      heading: cameraOptions.heading,
    }),
    [cameraOptions.pitch, cameraOptions.heading],
  );
  const mapCenter = useMemo(
    () => resolveMapCenter(center, cameraOptions.height),
    [center, cameraOptions.height],
  );
  const activeBaseMapStyle = useMemo(() => {
    if (introFlyEnabled && !introComplete) {
      return INTRO_BASE_MAP_STYLE;
    }
    return DEFAULT_BASE_MAP_STYLE;
  }, [introFlyEnabled, introComplete]);

  const shouldAutoLoad = autoLoadLayers ?? Boolean(configPath);
  const shouldFetch = shouldAutoLoad && configPath && layerData == null;

  const { layerConfig, toolsConfig } = useGetLayerConfig({
    path: configPath,
    enabled: shouldFetch,
  });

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

  const mergedLayerToggleStyle = useMemo(
    () => ({
      position: 'absolute',
      ...DEFAULT_LAYER_TOGGLE_STYLE,
      ...layerToggleConfig.style,
      ...layerToggleStyle,
    }),
    [layerToggleConfig.style, layerToggleStyle],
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
    return mergedLayerToggleStyle;
  }, [layerToggleContainer, mergedLayerToggleStyle, layerToggleConfig.style, layerToggleStyle]);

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

  const shouldApplyLayerToggle =
    shouldShowLayerToggle || activeLayers != null;

  const visibleLayers = useMemo(() => {
    if (!shouldApplyLayerToggle || !resolvedActiveLayers) {
      return layers;
    }
    return applyLayerToggleVisibility(layers, resolvedActiveLayers, {
      map: layerToggleConfig.map,
      configuredKeys: configuredLayerKeys,
    });
  }, [
    layers,
    resolvedActiveLayers,
    layerToggleConfig.map,
    configuredLayerKeys,
    shouldApplyLayerToggle,
  ]);

  const renderedLayers = useMemo(
    () => applyLayerLabelVisibility(visibleLayers, showLabels),
    [visibleLayers, showLabels],
  );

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

  useEffect(() => {
    if (layerData != null) {
      setLayers(patchRealtimeDeviceLayers(Array.isArray(layerData) ? layerData : []));
      return;
    }

    const patchedLayers = patchRealtimeDeviceLayers(layerConfig);
    const nextLayers = processLayerConfig ? processLayerConfig(patchedLayers) : patchedLayers;
    setLayers(Array.isArray(nextLayers) ? nextLayers : []);
    onLayerConfigLoaded?.({
      layerConfig: nextLayers,
      toolsConfig,
    });
  }, [layerData, layerConfig, processLayerConfig, toolsConfig, onLayerConfigLoaded]);

  const handleCreatedMap = useCallback(
    (viewer) => {
      mapRef.current = viewer;

      const originalFitView = viewer.fitView.bind(viewer);
      viewer.fitView = (options) => {
        if (!options?.entity || viewer.viewMode !== '3D') {
          return originalFitView(options);
        }

        const flyHeight =
          options.height ?? viewer.fitViewHeight ?? fitViewHeight ?? CLICK_FIT_VIEW_HEIGHT;
        const pitch = viewer.viewDefault?.pitch ?? cameraOptions.pitch ?? -35;

        return flyToEntityWithScreenOffset(viewer, options.entity, {
          height: flyHeight,
          pitch,
          screenOffsetRatio: fitViewScreenOffset,
          duration: options.duration ?? 2,
        });
      };

      const { scene } = viewer;
      scene.screenSpaceCameraController.enableTilt = false;

      if (introFlyEnabled) {
        applyIntroGlobeStyle(viewer);
        snapCameraToBoundsOffset(viewer, aspectViewBounds, {
          ...cameraOptions,
          range: introFlyOptions.height,
          screenOffsetY: introFlyOptions.screenOffsetY,
        });
      } else {
        applyDashboardSceneStyle(viewer);
      }

      viewer.trackedEntity = undefined;
      viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(
        ScreenSpaceEventType.LEFT_DOUBLE_CLICK,
      );

      setup3DView(viewer, {
        center: mapCenter,
        disableZoom,
        camera: cameraOptions,
        fitBounds,
        viewBounds: aspectViewBounds,
        regionRotation,
        regionTileMetaUrl,
        rotatingRing,
        introDuration: introFlyEnabled ? introFlyOptions.duration : 0,
        introStartRange: introFlyEnabled ? introFlyOptions.height : undefined,
        introScreenOffsetY: introFlyEnabled ? introFlyOptions.screenOffsetY : undefined,
      })
        .then(() => {
          if (introFlyEnabled) {
            applyDashboardSceneStyle(viewer);
            setIntroComplete(true);
          }
          createdMap?.(viewer);
          onCreatedMap?.(viewer);
          setMapReady(true);
        })
        .catch((error) => {
          if (process.env.NODE_ENV !== 'production') {
            console.error('[CSMap] setup3DView failed', error);
          }
        });
    },
    [
      mapCenter,
      createdMap,
      disableZoom,
      cameraOptions,
      fitBounds,
      aspectViewBounds,
      introFlyOptions.height,
      regionRotation,
      regionTileMetaUrl,
      rotatingRing,
      onCreatedMap,
      fitViewHeight,
      fitViewScreenOffset,
      introFlyEnabled,
      introFlyOptions,
    ],
  );

  useEffect(() => {
    if (!mapReady || !mapRef.current || !containerRef.current || !fitBounds) {
      return undefined;
    }

    const applyFit = () => {
      fitViewToBounds(mapRef.current, aspectViewBounds, cameraOptions);
    };

    applyFit();

    const observer = new ResizeObserver(applyFit);
    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [mapReady, fitBounds, aspectViewBounds, cameraOptions]);

  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map?.showTemplate || !map?.hideTemplate) {
      return undefined;
    }

    const originalShowTemplate = map.showTemplate.bind(map);
    const originalHideTemplate = map.hideTemplate.bind(map);
    const originalOnCloseBefore = map.onCloseTemplateBefore;

    map.showTemplate = (...args) => {
      const feature = args[0];

      if (autoView && feature && !popupCameraSnapshotRef.current) {
        popupCameraSnapshotRef.current = captureCameraView(map);
      }

      const pointId = resolveMonitorPointId(feature, map);
      if (pointId) {
        setHiddenLabelPointId(pointId);
      }

      const facilityId = resolveFacilityPointId(getFeatureProperties(feature, map));
      if (facilityId != null) {
        console.log(facilityId);
        onFacilityClickRef.current?.(facilityId, feature, map);
      }

      return originalShowTemplate(...args);
    };

    map.hideTemplate = (...args) => {
      if (!detailModalRef.current?.visible) {
        setHiddenLabelPointId(null);
      }
      return originalHideTemplate(...args);
    };

    map.onCloseTemplateBefore = (feature) => {
      if (
        autoView
        && !detailModalRef.current?.visible
        && popupCameraSnapshotRef.current
      ) {
        const snapshot = popupCameraSnapshotRef.current;
        popupCameraSnapshotRef.current = null;
        restoreCameraView(map, snapshot);
      }

      if (!detailModalRef.current?.visible) {
        setHiddenLabelPointId(null);
      }

      return originalOnCloseBefore?.(feature);
    };

    return () => {
      map.showTemplate = originalShowTemplate;
      map.hideTemplate = originalHideTemplate;
      map.onCloseTemplateBefore = originalOnCloseBefore;
    };
  }, [autoView, mapReady]);

  const shouldShowPressureLabels =
    showLabels &&
    showPressureLabels &&
    (resolvedActiveLayers?.includes('pressure') ||
      resolvedActiveLayers?.includes('mainControl') ||
      resolvedActiveLayers?.includes('flowStation') ||
      resolvedActiveLayers?.includes('waterQuality'));

  const shouldShowWaterPlantRipples = resolvedActiveLayers?.includes('plant');
  const shouldShowWaterPlantLabels =
    showLabels && showWaterPlantPressureLabels && shouldShowWaterPlantRipples;
  const shouldShowFacilityMapDotLabels =
    showLabels &&
    showFacilityMapDotFlowLabels &&
    FACILITY_MAP_DOT_TOGGLE_KEYS.some((key) => resolvedActiveLayers?.includes(key));

  const areaLayerToggleOptions = useMemo(
    () => ({
      shouldApplyLayerToggle,
      configuredLayerKeys,
      resolvedActiveLayers,
    }),
    [shouldApplyLayerToggle, configuredLayerKeys, resolvedActiveLayers],
  );

  const shouldShowAreaLevel1 = useMemo(
    () => resolveAreaLayerVisible(1, { show: showAreaLayer, ...areaLayerToggleOptions }),
    [showAreaLayer, areaLayerToggleOptions],
  );

  const shouldShowAreaLevel2 = useMemo(
    () => resolveAreaLayerVisible(2, { show: true, ...areaLayerToggleOptions }),
    [areaLayerToggleOptions],
  );

  const shouldShowAreaLevel3 = useMemo(
    () => resolveAreaLayerVisible(3, { show: true, ...areaLayerToggleOptions }),
    [areaLayerToggleOptions],
  );

  useEffect(() => {
    return () => {
      popupCameraSnapshotRef.current = null;
      if (mapRef.current) {
        teardown3DView(mapRef.current);
        showBaseImagery(mapRef.current);
        flyTo3D(mapRef.current, mapCenter, { ...cameraOptions, pitch: -88, height: 90000, duration: 0.8 });
      }
    };
  }, [mapCenter, cameraOptions]);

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

      const pointId =
        resolveMonitorPointId(feature, map) ||
        (payload.id != null ? String(payload.id) : null);
      if (pointId) {
        setHiddenLabelPointId(pointId);
      }
    },
    [showModal, enableDetailModal],
  );

  const handleCloseDetailModal = useCallback(() => {
    setDetailModal(null);
    if (!mapRef.current?.popupRef) {
      setHiddenLabelPointId(null);
    }
  }, []);

  return (
    <div ref={containerRef} className={classNames(prefix, className)} style={style}>
      <CsMap
        tk={tk}
        center={csMapCenter}
        viewMode="3D"
        dark
        autoView={autoView}
        closePopupAutoView={false}
        fitViewHeight={fitViewHeight}
        duration={0}
        defaultView={csMapDefaultView}
        height={height}
        width={width}
        createdMap={handleCreatedMap}
        showModal={handleShowModal}
        wrapDomStyle={{ backgroundColor: 'transparent' }}
        mapDomStyle={{
          position: 'absolute',
          inset: 0,
          height: '100%',
        }}
        baseMapStyle={activeBaseMapStyle}
        {...otherProps}
      >
        {mapReady ? (
          <div className={`${prefix}__overlay`}>
            <div className={`${prefix}__overlay-content`}>
              {shouldShowWaterPlantRipples ? (
                <WaterPlantRipples visible layerConfigs={visibleLayers} />
              ) : null}
              {shouldShowWaterPlantLabels ? (
                <WaterPlantLabels
                  visible
                  layerConfigs={renderedLayers}
                  hiddenPointId={hiddenLabelPointId}
                />
              ) : null}
              {shouldShowAreaLevel1 ? (
                <AreaLayer level={1} name="一级片区" zIndex={10} showLabels={false} />
              ) : null}
              {shouldShowAreaLevel2 ? (
                <AreaLayer level={2} name="二级片区" zIndex={12} showLabels={showLabels} />
              ) : null}
              {shouldShowAreaLevel3 ? (
                <AreaLayer level={3} name="三级片区" zIndex={14} showLabels={showLabels} />
              ) : null}
              {shouldAutoLoad ? (
                <ConfigLayer data={renderedLayers} showModal={handleShowModal} />
              ) : null}
              {shouldShowPressureLabels ? (
                <PressureMonitorLabels
                  visible
                  layerConfigs={renderedLayers}
                  hiddenPointId={hiddenLabelPointId}
                />
              ) : null}
              {shouldShowFacilityMapDotLabels ? (
                <FacilityMapDotLabels
                  visible
                  layerConfigs={renderedLayers}
                  hiddenPointId={hiddenLabelPointId}
                />
              ) : null}
              {children}
            </div>
          </div>
        ) : null}
      </CsMap>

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

export { setup3DView, teardown3DView };
export {
  captureCameraView,
  fitViewToBounds,
  flyIntroPushIn,
  flyTo3D,
  restoreCameraView,
  snapCameraToBoundsOffset,
} from './utils/cesiumHelpers';
export {
  DEFAULT_CENTER,
  DEFAULT_TK,
  CAMERA_3D,
  INTRO_FLY,
  DEFAULT_BASE_MAP_STYLE,
  INTRO_BASE_MAP_STYLE,
  TDT_DARK_IMAGERY_STYLE,
  TERRAIN_BOUNDS,
  REGION_BOUNDS,
  REGION_TILE_META_URL,
  REGION_SHADOW_LAYERS,
  ROTATING_RING,
} from './config';
export { addRotatingRingLayer, removeRotatingRingLayer } from './layers/rotatingRingLayer';
export {
  BUSINESS_LAYER_KEYS,
  DEFAULT_LAYER_TOGGLE_ACTIVE,
  DEFAULT_LAYER_TOGGLE_ITEMS,
  DEFAULT_LAYER_TOGGLE_STYLE,
} from './utils/layerToggle';
export {
  FACILITY_MAP_DOT_API,
  buildFacilityMapDotLayerConfigs,
  mergeFacilityMapDotLayers,
} from './utils/facilityMapDot';
export {
  DEVICE_VALUES_API,
  patchRealtimeDeviceLayers,
  patchRealtimeDeviceLayerItem,
} from './utils/deviceValues';
