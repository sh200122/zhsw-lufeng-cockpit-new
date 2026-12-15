import React, { forwardRef, useMemo } from 'react';
import { ConfigProvider, Table as AntTable } from 'antd';
import classNames from 'classnames';
import './style';

const prefixCls = 'ui-gd-table';

const VALUE_VARIANTS = ['blue', 'cyan', 'green'];

function renderGradientValue(variant, text) {
  return (
    <div
      className={classNames(
        `${prefixCls}-cell-block`,
        `${prefixCls}-cell-block-${variant}`,
      )}
    >
      <span className={classNames(`${prefixCls}-value`, `${prefixCls}-value-${variant}`)}>
        {text}
      </span>
    </div>
  );
}

function buildDefaultColumns(dataSource = [], labelField = 'label') {
  const firstRow = dataSource[0];
  if (!firstRow) {
    return [];
  }

  const valueKeys = Object.keys(firstRow).filter(
    (key) => key !== 'key' && key !== labelField,
  );

  return [
    {
      dataIndex: labelField,
      key: labelField,
      width: 94,
      align: 'left',
    },
    ...valueKeys.map((key, index) => ({
      dataIndex: key,
      key,
      width: 100,
      align: 'center',
      variant: VALUE_VARIANTS[index] || 'blue',
    })),
  ];
}

function normalizeColumns(columns, labelField) {
  return columns.map((column) => {
    const isLabelColumn =
      column.dataIndex === labelField ||
      column.key === labelField ||
      column.variant === 'label';

    if (isLabelColumn) {
      return {
        ...column,
        onHeaderCell: (...args) => {
          const cellProps = column.onHeaderCell?.(...args) || {};
          return {
            ...cellProps,
            className: classNames(`${prefixCls}-head-label`, cellProps.className),
          };
        },
        onCell: (...args) => {
          const cellProps = column.onCell?.(...args) || {};
          return {
            ...cellProps,
            className: classNames(`${prefixCls}-label-cell`, cellProps.className),
          };
        },
        render:
          column.render ||
          ((text) => <span className={`${prefixCls}-label`}>{text}</span>),
      };
    }

    const variant = column.variant || 'blue';

    return {
      ...column,
      align: column.align || 'center',
      onHeaderCell: (...args) => {
        const cellProps = column.onHeaderCell?.(...args) || {};
        return {
          ...cellProps,
          className: classNames(`${prefixCls}-head-value`, cellProps.className),
        };
      },
      onCell: (...args) => {
        const cellProps = column.onCell?.(...args) || {};
        return {
          ...cellProps,
          className: classNames(`${prefixCls}-cell-${variant}`, cellProps.className),
        };
      },
      render:
        column.render ||
        ((text) => renderGradientValue(variant, text)),
    };
  });
}

const GDTable = forwardRef((props, ref) => {
  const {
    className,
    columns,
    dataSource,
    labelField = 'label',
    pagination = false,
    showHeader = true,
    showSorterTooltip = false,
    ...restProps
  } = props;

  const mergedColumns = useMemo(() => {
    const sourceColumns = columns || buildDefaultColumns(dataSource, labelField);
    return normalizeColumns(sourceColumns, labelField);
  }, [columns, dataSource, labelField]);

  return (
    <ConfigProvider
      theme={{
        components: {
          Table: {
            colorBgContainer: 'transparent',
            headerBg: 'transparent',
            borderColor: 'transparent',
            colorText: '#ffffff',
            rowHoverBg: 'transparent',
            colorFillAlter: 'transparent',
          },
        },
      }}
    >
      <AntTable
        ref={ref}
        className={classNames(prefixCls, className)}
        columns={mergedColumns}
        dataSource={dataSource}
        pagination={pagination}
        showHeader={showHeader}
        showSorterTooltip={showSorterTooltip}
        {...restProps}
      />
    </ConfigProvider>
  );
});

GDTable.displayName = 'GDTable';
GDTable.SELECTION_COLUMN = AntTable.SELECTION_COLUMN;
GDTable.EXPAND_COLUMN = AntTable.EXPAND_COLUMN;
GDTable.SELECTION_ALL = AntTable.SELECTION_ALL;
GDTable.SELECTION_INVERT = AntTable.SELECTION_INVERT;
GDTable.SELECTION_NONE = AntTable.SELECTION_NONE;
GDTable.Column = AntTable.Column;
GDTable.ColumnGroup = AntTable.ColumnGroup;
GDTable.Summary = AntTable.Summary;

export default GDTable;
