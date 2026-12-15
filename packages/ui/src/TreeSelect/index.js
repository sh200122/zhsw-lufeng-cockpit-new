import React from 'react';
import { ConfigProvider } from 'antd';
import { TreeSelect as AntdTreeSelect } from 'antd';
import classNames from 'classnames';
import arrowIcon from '../DatePicker/assets/arrow.svg';
import './style';

const prefix = 'ui-tree-select';

export default function TreeSelect(props) {
  const {
    treeData = [],
    className,
    style,
    width = 226,
    height = 56,
    fontSize = 16,
    paddingLeft = 16,
    paddingRight = 48,
    arrowRight = 16,
    ...otherProps
  } = props;

  return (
    <ConfigProvider
      theme={{
        components: {
          TreeSelect: {
            colorBgContainer: 'transparent',
            colorText: '#ffffff',
            colorTextPlaceholder: 'rgba(255,255,255,0.65)',
            colorBorder: 'transparent',
            activeBorderColor: 'transparent',
            hoverBorderColor: 'transparent',
            selectorBg: 'transparent',
            controlOutline: 'transparent',
            boxShadowSecondary: 'none',
          },
        },
      }}
    >
      <AntdTreeSelect
        showSearch={false}
        variant="borderless"
        dropdownMatchSelectWidth={false}
        popupMatchSelectWidth={false}
        popupClassName={classNames(`${prefix}-dropdown`)}
        placeholder="请选择"
        allowClear={false}
        treeDefaultExpandAll
        treeNodeLabelProp="title"
        treeData={treeData}
        suffixIcon={<img src={arrowIcon} alt="" className={`${prefix}-arrow-icon`} />}
        className={classNames(prefix, className)}
        style={{
          width,
          '--ui-tree-select-height': `${height}px`,
          '--ui-tree-select-font-size': `${fontSize}px`,
          '--ui-tree-select-padding-left': `${paddingLeft}px`,
          '--ui-tree-select-padding-right': `${paddingRight}px`,
          '--ui-tree-select-arrow-right': `${arrowRight}px`,
          ...style,
        }}
        {...otherProps}
      />
    </ConfigProvider>
  );
}
