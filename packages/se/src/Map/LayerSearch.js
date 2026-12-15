import React, { useCallback, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { AutoComplete } from 'antd';
import useProps from '@vtx/ol-map/lib/use-props';
import { getMapFeatureInfoByText } from '@vtx/ol-map/lib/tools/Search';
import LayerToolWrap from './LayerToolWrap';
import SearchToolIcon from './SearchToolIcon';

const DEFAULT_DEBOUNCE = 500;

export default function LayerSearch(props) {
  const {
    show = true,
    placeholder = '请输入',
    width = 200,
    debounce = DEFAULT_DEBOUNCE,
    className,
    onSelect,
    onClear,
    ...rest
  } = props;

  const { map } = useProps();
  const timerRef = useRef(null);
  const [options, setOptions] = useState([]);
  const [value, setValue] = useState('');

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSearch = useCallback(
    (searchText) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      if (!map || !searchText) {
        setOptions([]);
        return;
      }

      timerRef.current = setTimeout(() => {
        getMapFeatureInfoByText(map, searchText).then(setOptions);
      }, debounce);
    },
    [map, debounce],
  );

  const handleSelect = useCallback(
    (selectedValue, option) => {
      if (!map) {
        return;
      }

      let feature;
      options.forEach((group) => {
        group.options?.forEach((item) => {
          if (item.value === selectedValue) {
            feature = item;
          }
        });
      });

      if (feature) {
        map.showTemplate(feature);
        map.fitView(option);
        setValue(option?.label ?? feature.label ?? '');
        onSelect?.(feature, option);
      }
    },
    [map, options, onSelect],
  );

  const handleClear = useCallback(() => {
    if (!map) {
      return;
    }

    map.fitView();
    map.hideTemplate();
    setValue('');
    setOptions([]);
    onClear?.();
  }, [map, onClear]);

  if (show === false || !map) {
    return null;
  }

  const searchContent = (
    <AutoComplete
      allowClear
      className={classNames('ol-map-search-wrap', className)}
      classNames={{ popup: { root: 'se-map-layer-search-dropdown' } }}
      listHeight={200}
      options={options}
      placeholder={placeholder}
      size="large"
      style={{ width }}
      value={value}
      virtual={false}
      popupClassName="se-map-layer-search-dropdown"
      onSearch={handleSearch}
      onChange={setValue}
      onSelect={handleSelect}
      onClear={handleClear}
      {...rest}
    />
  );

  return <LayerToolWrap content={<SearchToolIcon />}>{searchContent}</LayerToolWrap>;
}
