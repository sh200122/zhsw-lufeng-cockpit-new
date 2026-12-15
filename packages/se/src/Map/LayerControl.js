import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import { Tree } from 'antd';
import useProps from '@vtx/ol-map/lib/use-props';
import { getTreeDataByLayers } from '@vtx/ol-map/lib/tools/layer-control';
import LayerToolIcon from './LayerToolIcon';
import LayerToolWrap from './LayerToolWrap';

export default function LayerControl(props) {
  const {
    show = true,
    showAll = true,
    treeClassName,
    maxHeight,
    onChange,
    children,
    ...other
  } = props;

  const { map } = useProps();
  const [treeData, setTreeData] = useState([]);
  const [checkedKeys, setCheckedKeys] = useState([]);

  useEffect(() => {
    if (!map?.layers) {
      return undefined;
    }

    const layersChange = (layers) => {
      setCheckedKeys(map.layers?.getShowKeys?.() || []);
      setTreeData(getTreeDataByLayers(layers));
    };

    layersChange(map.layers.layers);
    map.layers.on('change', layersChange);

    return () => {
      map.layers.un('change', layersChange);
    };
  }, [map]);

  if (show === false) {
    return null;
  }

  const handleCheck = (keys, event) => {
    map.layers.setShowByKeys(keys);
    onChange?.(keys, event);
  };

  const treeContent =
    treeData?.length > 0 ? (
      <div
        className="ol-map-tools-layer-tree-wrap"
        style={maxHeight != null ? { maxHeight } : undefined}
      >
        <Tree
          showIcon
          checkable
          selectable={false}
          defaultExpandAll
          treeData={
            showAll
              ? [
                  {
                    title: '全部',
                    key: 'ALL',
                    children: treeData,
                  },
                ]
              : treeData
          }
          checkedKeys={checkedKeys}
          onCheck={handleCheck}
          rootClassName={classNames(treeClassName)}
          {...other}
        />
        {children}
      </div>
    ) : null;

  if (!treeContent) {
    return null;
  }

  return <LayerToolWrap content={<LayerToolIcon />}>{treeContent}</LayerToolWrap>;
}
