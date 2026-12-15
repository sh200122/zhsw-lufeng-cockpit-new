import React, { useEffect, useMemo, useState } from 'react';
import { Popup, useProps } from '@vtx/cs-map';
import http from '@vtx/ol-map-layer/lib/_util/http';
import { transform } from '@vtx/ol-map-layer/lib/_util/transform';
import { MyEmpty } from '@vtx/ol-map-layer/lib/facility-layer/Template';
import {
  adaptFeature,
  extractFacilityId,
  getFeatureProperties,
} from '../../utils/adaptFeature';

/**
 * CSMap 设施弹窗：自行拉取详情并使用 cs-map Popup 渲染（避免 ol-map Popup 上下文缺失）
 */
export default function LayerPopupTemplate(props) {
  const {
    feature,
    showModal,
    valueField,
    customButton,
    fields,
    footerList,
    detail,
    showFactor,
    version = '1',
    filterFiled,
  } = props;

  const { map, showModal: ctxShowModal } = useProps();
  const adaptedFeature = useMemo(() => adaptFeature(feature, map), [feature, map]);
  const properties = useMemo(
    () => getFeatureProperties(feature, map),
    [feature, map],
  );
  const facilityId = useMemo(
    () => extractFacilityId(properties, valueField),
    [properties, valueField],
  );

  const [list, setList] = useState(fields || []);
  const [monitorList, setMonitorList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setList(fields || []);
    setMonitorList([]);

    if (!facilityId) {
      return;
    }

    let cancelled = false;

    const loadDetail = async () => {
      setLoading(true);
      try {
        const res = await http.get('/cloud/jcss-reborn/facility/get', {
          body: {
            id: facilityId,
            desensitization: false,
            coordType: 'wgs84',
          },
        });

        if (cancelled) {
          return;
        }

        if (!res?.result && res?.data) {
          const detailData = res.data;
          const fieldRes = await http.get('/cloud/jcss-reborn/facility/type/view/detail', {
            body: { code: detailData.typeCode },
          });

          if (cancelled) {
            return;
          }

          if (String(fieldRes?.result) === '0' && fieldRes?.data) {
            const { baseFields = [], customFields = [] } = fieldRes.data;
            const allField = [...customFields, ...baseFields];
            let nextList = [];

            if (fields?.length) {
              nextList = fields.map((row) => {
                let item = {
                  content: row.content,
                  value: row.value,
                  showName: row.label,
                };
                allField.forEach((field) => {
                  if (row.key === field.key || row.key === field.showKey) {
                    item = { ...field, showName: row.label };
                  }
                });
                return item;
              });
              nextList = transform(nextList, detailData);
            } else if (baseFields.length) {
              nextList = transform(
                baseFields.filter((row) => row.tableShow),
                detailData,
              );
            }

            setList(nextList);
          }
        }
      } catch (e) {
        // ignore
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    const loadFactor = async () => {
      if (!showFactor && version !== '2') {
        return;
      }

      try {
        const res = await http.get('/cloud/zhsw-jcyj/api/dataQuery/getFactorInfoFromFacilityId', {
          body: { facilityId },
        });

        if (cancelled || String(res?.result) !== '0') {
          return;
        }

        const nextMonitorList = [];
        res.data?.forEach((item) => {
          item.factorValues?.forEach((factor) => {
            nextMonitorList.push({
              label: `${factor.factorName}${factor.unit ? `(${factor.unit})` : ''}`,
              value: factor.formatValue,
            });
          });
        });

        if (res.data?.[0]?.factorValues?.[0]?.timeDesc) {
          nextMonitorList.push({
            label: '数据采集时间',
            value: res.data[0].factorValues[0].timeDesc,
            key: 'monitorTime',
          });
        }

        setMonitorList(nextMonitorList);
      } catch (e) {
        // ignore
      }
    };

    loadDetail();
    loadFactor();

    return () => {
      cancelled = true;
    };
  }, [facilityId, fields, showFactor, version]);

  const handleDetailClick = () => {
    const handler = showModal || ctxShowModal;
    handler?.(adaptedFeature, map, '1');
  };

  const contentList = [...list, ...monitorList].map((item) => ({
    label: item.label || item.showName,
    value: item.value ?? item.content,
    unit: item.unit,
    onAlarm: item.onAlarm,
    style: item.style,
    span: item.span,
  }));

  const resolvedDetail = {
    show: !!(showModal || ctxShowModal || detail?.show),
    onClick: detail?.onClick || handleDetailClick,
    ...detail,
  };

  if (!facilityId) {
    return <MyEmpty />;
  }

  return (
    <Popup.Template
      loading={loading}
      contentList={contentList}
      footerList={footerList}
      detail={resolvedDetail}
      column={props.column}
      gutter={props.gutter}
      width={props.width}
    >
      {customButton ? <div className="device-layer-custom-btn">{customButton}</div> : null}
    </Popup.Template>
  );
}
