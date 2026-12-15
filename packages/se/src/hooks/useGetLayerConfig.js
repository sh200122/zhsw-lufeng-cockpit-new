/**
 * @returns 获取GIS一张图图层配置
 */
import { useState, useEffect } from 'react';
import { getUrlParam, getVtxToken } from '@vtx/utils';
import http from '../utils/request';
import config from '../config';

export const getConfig = (params) => {
  return http
    .get(`${config.publicUrlJCSSREBORN}/api/frontDisplayConfig/list`, { body: params })
    .then((res) => {
      let layerConfig = [];
      let toolsConfig = {};
      if (String(res?.result) === '0') {
        if (res?.data?.length) {
          const { dataStr } = res.data[0];

          if (dataStr) {
            layerConfig = JSON.parse(dataStr);
            if (Array.isArray(layerConfig)) {
              layerConfig = layerConfig;
            } else if (Object.prototype.toString.call(layerConfig) === '[object Object]') {
              toolsConfig = layerConfig;
              layerConfig = layerConfig?.data || [];
            } else {
              layerConfig = [];
            }
          }
        }
      }
      return { config: layerConfig, toolsConfig };
    })
    .catch(() => ({ config: [], toolsConfig: {} }));
};

function useGetLayerConfig(options = {}) {
  const { path, enabled = true } = options;
  const { code } = getUrlParam();
  const [layerConfig, setLayerConfig] = useState([]);
  const [toolsConfig, setToolsConfig] = useState({});

  const tenantId = getVtxToken('tenantId');

  useEffect(() => {
    if (!enabled || !path) {
      return;
    }

    const params = {
      tenantId,
      path,
    };
    if (code) {
      params.code = code;
    }
    getConfig(params).then((val) => {
      setLayerConfig(val?.config || []);
      setToolsConfig(val?.toolsConfig || {});
    });
  }, [enabled, path, code, tenantId]);

  return {
    layerConfig,
    toolsConfig,
  };
}

export default useGetLayerConfig;
