import React, { useEffect, useState } from 'react';
import { FeatureLayer } from '@vtx/cs-map';
import AreaLabels from '../../components/AreaLabels';
import {
  fetchAreaData,
  fetchAreaPartitionList,
  mergeAreaPartitionMetrics,
  normalizeAreaBoundaryFeatures,
  normalizeAreaFeatures,
} from '../../service/area';

const colorConfig = {
  1: {
    fillColor: 'rgba(127,97,248,0.03)',
    strokeColor: 'rgba(148, 121, 255, 1)',
    strokeWidth: 4,
  },
  2: {
    fillColor: 'rgba(20,255,122,0.03)',
    strokeColor: 'rgba(93, 193, 136, 1)',
    strokeWidth: 2,
  },
  3: {
    fillColor: 'rgba(205,145,60,0.03)',
    strokeColor: 'rgba(205, 145, 60, 1)',
    strokeWidth: 2,
  },
};

export default function AreaLayer(props) {
  const {
    level = 1,
    name = '一级片区',
    show = true,
    showLabels = true,
    metricLabel = '上月漏损率',
    labelHideCameraHeight,
    zIndex = 10,
  } = props;
  const [rawList, setRawList] = useState([]);
  const [data, setData] = useState([]);
  const [boundaryData, setBoundaryData] = useState([]);
  const colors = colorConfig[level] || colorConfig[1];

  useEffect(() => {
    let cancelled = false;

    async function loadAreaData() {
      const gisList = await fetchAreaData({ level });
      const normalizedGisList = Array.isArray(gisList) ? gisList : [];
      let labelList = normalizedGisList;

      if (showLabels) {
        const metricsList = await fetchAreaPartitionList({ level });
        labelList = mergeAreaPartitionMetrics(normalizedGisList, metricsList);
      }

      if (cancelled) {
        return;
      }

      setRawList(labelList);
      setData(normalizeAreaFeatures(normalizedGisList));
      setBoundaryData(normalizeAreaBoundaryFeatures(normalizedGisList));
    }

    loadAreaData();

    return () => {
      cancelled = true;
    };
  }, [level, showLabels]);

  if (!show || !data.length) {
    return null;
  }

  return (
    <>
      <FeatureLayer
        show={show}
        data={data}
        cancelPopup
        viewOnly
        style={() => ({
          type: 'Polygon',
          style: {
            fill: {
              color: colors.fillColor,
            },
          },
        })}
        zIndex={zIndex}
        name={name}
        id={`Area${level}`}
        legend={{
          icon: 'AREA',
          color: colors.strokeColor,
          type: 'CommonIcon2',
          hideFooter: true,
        }}
      />
      <FeatureLayer
        show={show}
        data={boundaryData}
        cancelPopup
        viewOnly
        layerControl={false}
        style={() => ({
          type: 'Polyline',
          style: {
            stroke: {
              color: colors.strokeColor,
              opacity: 1,
              width: colors.strokeWidth,
            },
          },
        })}
        zIndex={zIndex + 1}
        id={`Area${level}Border`}
      />
      {showLabels ? (
        <AreaLabels
          items={rawList}
          level={level}
          show={show}
          accentColor={colors.strokeColor}
          metricLabel={metricLabel}
          labelHideCameraHeight={labelHideCameraHeight}
          zIndex={zIndex + 2}
        />
      ) : null}
    </>
  );
}
